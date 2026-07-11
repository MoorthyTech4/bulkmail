require("dotenv").config();

const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());




mongoose
  .connect(process.env.MONGO_URI)
  .then(function () {
    console.log("Connected to DB");
  })
  .catch(function (error) {
    console.log(error);
  });


const credentialSchema = new mongoose.Schema({}, { strict: false });
const credential = mongoose.model("credential", credentialSchema, "bulkmail");

const emailHistorySchema = new mongoose.Schema({
  subject: String,
  body: String,
  recipients: [String],
  totalCount: Number,
  successCount: Number,
  failedCount: Number,
  status: { type: String, enum: ["success", "partial", "failed"] },
  sentAt: { type: Date, default: Date.now },
});
const EmailHistory = mongoose.model("EmailHistory", emailHistorySchema);

const adminSchema = new mongoose.Schema({
  username: String,
  password: String,
});
const Admin = mongoose.model("Admin", adminSchema, "admins");


function createTransporter(user, pass) {
  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

app.post("/login", function (req, res) {
  const { username, password } = req.body;
  credential.findOne({ user: username, pass: password })
    .then(function (found) {
      if (found) {
        res.send({ success: true, message: "Login successful" });
      } else {
        res.send({ success: false, message: "Invalid credentials" });
      }
    })
    .catch(function (err) {
      res.status(500).send({ success: false, message: "Server error" });
    });
});

app.post("/sendemail", function (req, res) {
  const { msg, subject, emailList } = req.body;

  if (!emailList || emailList.length === 0) {
    return res.send({ success: false, message: "No email list provided" });
  }

  credential
    .find()
    .then(function (data) {
      if (!data || data.length === 0) {
        return res.send({ success: false, message: "No credentials found in DB" });
      }

      const user = data[0].toJSON().user;
      const pass = data[0].toJSON().pass;
      const transporter = createTransporter(user, pass);

      let successCount = 0;
      let failedCount = 0;

      new Promise(function (resolve, reject) {
        let chain = Promise.resolve();

        emailList.forEach(function (email) {
          chain = chain
            .then(function () {
              return transporter.sendMail({
                from: user,
                to: email,
                subject: subject || "A message from Bulk Mail App",
                text: msg,
              });
            })
            .then(function () {
              successCount++;
              console.log("Email sent to: " + email);
            })
            .catch(function (err) {
              failedCount++;
              console.log("Failed to send to: " + email, err.message);
            });
        });

        chain.then(resolve).catch(reject);
      })
        .then(function () {
          const status =
            failedCount === 0
              ? "success"
              : successCount === 0
              ? "failed"
              : "partial";

          return EmailHistory.create({
            subject: subject || "A message from Bulk Mail App",
            body: msg,
            recipients: emailList,
            totalCount: emailList.length,
            successCount,
            failedCount,
            status,
          });
        })
        .then(function () {
          res.send({
            success: true,
            successCount,
            failedCount,
            message: `Sent ${successCount}/${emailList.length} emails`,
          });
        })
        .catch(function (err) {
          console.log(err);
          res.send({ success: false, message: "Error during sending" });
        });
    })
    .catch(function (error) {
      console.log(error);
      res.status(500).send({ success: false, message: "DB error" });
    });
});


app.get("/history", function (req, res) {
  EmailHistory.find()
    .sort({ sentAt: -1 })
    .then(function (history) {
      res.send({ success: true, data: history });
    })
    .catch(function (err) {
      res.status(500).send({ success: false, message: "Failed to fetch history" });
    });
});


app.delete("/history/:id", function (req, res) {
  EmailHistory.findByIdAndDelete(req.params.id)
    .then(function () {
      res.send({ success: true, message: "Deleted" });
    })
    .catch(function () {
      res.status(500).send({ success: false, message: "Delete failed" });
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, function () {
  console.log("Server Started on port " + PORT);
});
