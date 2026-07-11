import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

const API = import.meta.env.VITE_API_URL;

function History() {
  const [history, sethistory] = useState([]);
  const [loading, setloading] = useState(true);
  const [expanded, setexpanded] = useState(null);
  const [deleting, setdeleting] = useState(null);

  function fetchhistory() {
    axios
      .get(`${API}/history`)
      .then(function (res) {
        if (res.data.success) sethistory(res.data.data);
      })
      .catch(function () {})
      .finally(function () {
        setloading(false);
      });
  }

  useEffect(function () {
    fetchhistory();
  }, []);

  function handledelete(id) {
    setdeleting(id);
    axios
      .delete(`${API}/history/${id}`)
      .then(function () {
        sethistory(function (prev) {
          return prev.filter(function (h) { return h._id !== id; });
        });
        if (expanded === id) setexpanded(null);
      })
      .catch(function () {})
      .finally(function () {
        setdeleting(null);
      });
  }

  function toggleexpand(id) {
    setexpanded(function (prev) { return prev === id ? null : id; });
  }

  const statuscolor = {
    success: "bg-green-500/10 text-green-400 border-green-500/20",
    partial: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    failed: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <Navbar />

      <main className="flex-1 md:ml-60 px-4 md:px-8 py-8 pb-24 md:pb-8">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-white text-2xl md:text-3xl font-bold">History</h1>
              <p className="text-slate-400 text-sm mt-1">All previously sent campaigns</p>
            </div>
            <span className="text-slate-500 text-sm">{history.length} total</span>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-16">
              <svg className="animate-spin" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6366F1" strokeWidth="2">
                <path d="M21 12a9 9 0 11-6.219-8.56" />
              </svg>
            </div>
          ) : history.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-16 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-4">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10" /><polyline points="12,6 12,12 16,14" />
                </svg>
              </div>
              <p className="text-slate-400 font-medium">No history yet</p>
              <p className="text-slate-600 text-sm mt-1">Sent campaigns will appear here.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {history.map(function (item) {
                const isopen = expanded === item._id;

                return (
                  <div
                    key={item._id}
                    className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden"
                  >
                    {/* Row */}
                    <div className="px-5 py-4 flex items-center gap-4">
                      <button
                        onClick={function () { toggleexpand(item._id); }}
                        className="flex-1 flex items-start md:items-center gap-4 text-left min-w-0"
                      >
                        <div className="w-9 h-9 bg-slate-800 rounded-xl flex items-center justify-center shrink-0">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366F1" strokeWidth="2">
                            <path d="M22 2L11 13" /><path d="M22 2L15 22L11 13L2 9L22 2Z" />
                          </svg>
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className="text-white font-medium text-sm truncate">{item.subject}</p>
                          <p className="text-slate-500 text-xs mt-0.5">
                            {new Date(item.sentAt).toLocaleDateString("en-IN", {
                              day: "numeric", month: "short", year: "numeric",
                              hour: "2-digit", minute: "2-digit"
                            })}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-slate-500 text-xs hidden md:block">
                            {item.successCount}/{item.totalCount}
                          </span>
                          <span className={`text-xs px-2.5 py-1 rounded-full border font-medium capitalize ${statuscolor[item.status]}`}>
                            {item.status}
                          </span>
                          <svg
                            width="16" height="16" viewBox="0 0 24 24" fill="none"
                            stroke="#475569" strokeWidth="2" strokeLinecap="round"
                            className={`transition-transform ${isopen ? "rotate-180" : ""}`}
                          >
                            <polyline points="6,9 12,15 18,9" />
                          </svg>
                        </div>
                      </button>

                      <button
                        onClick={function () { handledelete(item._id); }}
                        disabled={deleting === item._id}
                        className="text-slate-600 hover:text-red-400 transition-all disabled:opacity-40 shrink-0"
                      >
                        {deleting === item._id ? (
                          <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 12a9 9 0 11-6.219-8.56" />
                          </svg>
                        ) : (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <polyline points="3,6 5,6 21,6" /><path d="M19,6l-1,14H6L5,6" />
                            <path d="M10,11v6" /><path d="M14,11v6" />
                            <path d="M9,6V4h6v2" />
                          </svg>
                        )}
                      </button>
                    </div>

                    {/* Expanded */}
                    {isopen && (
                      <div className="border-t border-slate-800 px-5 py-4 bg-slate-950/50">
                        <div className="grid grid-cols-3 gap-4 mb-4">
                          <div className="bg-slate-800 rounded-xl p-3 text-center">
                            <p className="text-slate-500 text-xs">Total</p>
                            <p className="text-white font-bold text-lg">{item.totalCount}</p>
                          </div>
                          <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-3 text-center">
                            <p className="text-green-500 text-xs">Sent</p>
                            <p className="text-green-400 font-bold text-lg">{item.successCount}</p>
                          </div>
                          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 text-center">
                            <p className="text-red-500 text-xs">Failed</p>
                            <p className="text-red-400 font-bold text-lg">{item.failedCount}</p>
                          </div>
                        </div>

                        <div className="mb-3">
                          <p className="text-slate-500 text-xs font-medium uppercase tracking-widest mb-2">Message</p>
                          <p className="text-slate-300 text-sm leading-relaxed bg-slate-800 rounded-xl px-4 py-3">
                            {item.body}
                          </p>
                        </div>

                        <div>
                          <p className="text-slate-500 text-xs font-medium uppercase tracking-widest mb-2">
                            Recipients ({item.recipients.length})
                          </p>
                          <div className="bg-slate-800 rounded-xl px-4 py-3 max-h-28 overflow-y-auto flex flex-wrap gap-2">
                            {item.recipients.map(function (email, idx) {
                              return (
                                <span
                                  key={idx}
                                  className="text-slate-400 text-xs bg-slate-700 px-2 py-1 rounded-lg"
                                >
                                  {email}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default History;
