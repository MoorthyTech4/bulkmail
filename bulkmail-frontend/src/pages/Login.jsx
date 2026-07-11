import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const API = import.meta.env.VITE_API_URL;

console.log(API);


function Login() {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const [error, seterror] = useState("");
  const [loading, setloading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  function handleusername(e) {
    setusername(e.target.value);
  }

  function handlepassword(e) {
    setpassword(e.target.value);
  }

  function handlesubmit() {
    if (!username || !password) {
      seterror("Please fill in all fields");
      return;
    }

    setloading(true);
    seterror("");

    axios
      .post(`${API}/login`, { username, password })
      .then(function (response) {
        if (response.data.success) {
          login();
          navigate("/dashboard");
        } else {
          seterror("Invalid username or password");
        }
      })
      .catch(function () {
        seterror("Server error. Please try again.");
      })
      .finally(function () {
        setloading(false);
      });
  }

  function handlekeydown(e) {
    if (e.key === "Enter") handlesubmit();
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md relative">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-indigo-600/30">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2L11 13" /><path d="M22 2L15 22L11 13L2 9L22 2Z" />
            </svg>
          </div>
          <h1 className="text-white text-2xl font-bold tracking-tight">BulkMail</h1>
          <p className="text-slate-500 text-sm mt-1">Sign in to your account</p>
        </div>

        {/* Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 mb-5 flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2">
                <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-slate-300 text-sm font-medium">Username</label>
              <input
                type="text"
                value={username}
                onChange={handleusername}
                onKeyDown={handlekeydown}
                placeholder="admin"
                className="bg-slate-800 border border-slate-700 focus:border-indigo-500 outline-none rounded-xl px-4 py-3 text-white placeholder-slate-600 text-sm transition-all"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-slate-300 text-sm font-medium">Password</label>
              <input
                type="password"
                value={password}
                onChange={handlepassword}
                onKeyDown={handlekeydown}
                placeholder="••••••••"
                className="bg-slate-800 border border-slate-700 focus:border-indigo-500 outline-none rounded-xl px-4 py-3 text-white placeholder-slate-600 text-sm transition-all"
              />
            </div>

            <button
              onClick={handlesubmit}
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-all mt-1 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M21 12a9 9 0 11-6.219-8.56" />
                  </svg>
                  Signing in...
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </div>
        </div>

        <p className="text-center text-slate-600 text-xs mt-6">
          BulkMail · Email Campaign Manager
        </p>
      </div>
    </div>
  );
}

export default Login;
