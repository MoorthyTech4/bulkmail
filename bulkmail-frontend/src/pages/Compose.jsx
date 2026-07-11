import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import FileUpload from "../components/FileUpload";
import { useMail } from "../context/MailContext";

const API = import.meta.env.VITE_API_URL;

function Compose() {
  const { emailList, msg, setMsg, subject, setSubject, resetForm } = useMail();
  const [sending, setsending] = useState(false);
  const [result, setresult] = useState(null); // null | {success,message,successCount,failedCount}

  function handlemsg(e) {
    setMsg(e.target.value);
  }

  function handlesubject(e) {
    setSubject(e.target.value);
  }

  function handlesend() {
    if (!subject.trim()) {
      setresult({ success: false, message: "Please enter a subject line." });
      return;
    }
    if (!msg.trim()) {
      setresult({ success: false, message: "Please enter the email body." });
      return;
    }
    if (emailList.length === 0) {
      setresult({ success: false, message: "Please upload a recipient list." });
      return;
    }

    setsending(true);
    setresult(null);

    axios
      .post(`${API}/sendemail`, { msg, subject, emailList })
      .then(function (response) {
        setresult(response.data);
        if (response.data.success) {
          resetForm();
        }
      })
      .catch(function () {
        setresult({ success: false, message: "Network error. Is the server running?" });
      })
      .finally(function () {
        setsending(false);
      });
  }

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <Navbar />

      <main className="flex-1 md:ml-60 px-4 md:px-8 py-8 pb-24 md:pb-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-white text-2xl md:text-3xl font-bold">Compose</h1>
            <p className="text-slate-400 text-sm mt-1">Write and send a bulk email campaign</p>
          </div>

          {/* Result banner */}
          {result && (
            <div
              className={`rounded-2xl px-5 py-4 mb-6 flex items-start gap-3 border ${
                result.success
                  ? "bg-green-500/10 border-green-500/20"
                  : "bg-red-500/10 border-red-500/20"
              }`}
            >
              {result.success ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2.5" className="mt-0.5 shrink-0">
                  <polyline points="20,6 9,17 4,12" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2" className="mt-0.5 shrink-0">
                  <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              )}
              <div>
                <p className={`font-medium text-sm ${result.success ? "text-green-400" : "text-red-400"}`}>
                  {result.success ? "Campaign sent!" : "Error"}
                </p>
                <p className="text-slate-400 text-sm mt-0.5">{result.message}</p>
                {result.success && (
                  <p className="text-slate-500 text-xs mt-1">
                    ✓ {result.successCount} delivered
                    {result.failedCount > 0 && ` · ✗ ${result.failedCount} failed`}
                  </p>
                )}
              </div>
              <button
                onClick={function () { setresult(null); }}
                className="ml-auto text-slate-600 hover:text-slate-400 transition-all"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          )}

          {/* Form */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col gap-6">
            {/* Subject */}
            <div className="flex flex-col gap-2">
              <label className="text-slate-300 text-sm font-medium">Subject</label>
              <input
                type="text"
                value={subject}
                onChange={handlesubject}
                placeholder="Enter email subject..."
                className="bg-slate-800 border border-slate-700 focus:border-indigo-500 outline-none rounded-xl px-4 py-3 text-white placeholder-slate-600 text-sm transition-all"
              />
            </div>

            {/* Body */}
            <div className="flex flex-col gap-2">
              <label className="text-slate-300 text-sm font-medium">Message Body</label>
              <textarea
                value={msg}
                onChange={handlemsg}
                placeholder="Write your email message here..."
                rows={8}
                className="bg-slate-800 border border-slate-700 focus:border-indigo-500 outline-none rounded-xl px-4 py-3 text-white placeholder-slate-600 text-sm transition-all resize-none"
              />
              <p className="text-slate-600 text-xs text-right">{msg.length} characters</p>
            </div>

            {/* File upload */}
            <FileUpload />

            {/* Divider */}
            <div className="border-t border-slate-800"></div>

            {/* Send button */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="text-slate-500 text-sm">
                {emailList.length > 0 ? (
                  <span className="text-indigo-400 font-medium">
                    {emailList.length} recipients loaded
                  </span>
                ) : (
                  "No recipients loaded"
                )}
              </div>

              <button
                onClick={handlesend}
                disabled={sending}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-xl transition-all flex items-center gap-2 w-full md:w-auto justify-center"
              >
                {sending ? (
                  <>
                    <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <path d="M21 12a9 9 0 11-6.219-8.56" />
                    </svg>
                    Sending {emailList.length} emails...
                  </>
                ) : (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                      <path d="M22 2L11 13" /><path d="M22 2L15 22L11 13L2 9L22 2Z" />
                    </svg>
                    Send Campaign
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Compose;
