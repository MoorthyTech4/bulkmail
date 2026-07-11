# BulkMail - Email Campaign Manager

BulkMail is a full-stack web application that allows users to send bulk emails efficiently using Gmail SMTP. Users can upload email addresses from an Excel file, compose personalized email campaigns, track email history, and manage previous campaigns through an intuitive dashboard.

---

## Features

- Secure Admin Login
- Send bulk emails using Gmail SMTP
- Upload recipient email list from Excel (.xlsx)
- Compose custom email subject and message
- Dashboard with campaign statistics
- Email campaign history
- Delete previous email history
- Fully responsive user interface
- MongoDB Atlas database integration

---

## Tech Stack

### Frontend

- React.js
- Vite
- React Router DOM
- Axios
- Tailwind CSS
- XLSX (Excel file reader)

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Nodemailer
- dotenv
- CORS

---

## Project Structure

```text
BulkMail/
│
├── bulkmail-frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── context/
│   └── App.jsx
│
└── bulkmail-backend/
    ├── server.js
    ├── .env
    └── package.json
```

---

## Installation

### Clone the Repository

```bash
git clone https://github.com/your-username/bulkmail.git
```

### Install Frontend

```bash
cd bulkmail-frontend
npm install
npm run dev
```

### Install Backend

```bash
cd bulkmail-backend
npm install
npm start
```

---

## Environment Variables

### Backend (.env)

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

GMAIL_PASS=your_gmail_app_password

JWT_SECRET=your_secret_key
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000
```

---

## How It Works

1. Login using admin credentials.
2. Upload an Excel file containing recipient email addresses.
3. Compose an email subject and message.
4. Send emails using Gmail SMTP.
5. View campaign history and delivery statistics.
6. Delete unwanted history records.

---

## Database Collections

### admins

Stores admin login credentials.

```json
{
  "username": "admin",
  "password": "password"
}
```

### bulkmail

Stores Gmail SMTP credentials.

```json
{
  "user": "example@gmail.com",
  "pass": "gmail_app_password"
}
```