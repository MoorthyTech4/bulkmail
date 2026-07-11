import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";

const API = import.meta.env.VITE_API_URL;

function Dashboard() {
  const [history, sethistory] = useState([]);
  const [loading, setloading] = useState(true);
  const navigate = useNavigate();

  useEffect(function () {
    axios
      .get(`${API}/history`)
      .then(function (res) {
        if (res.data.success) sethistory(res.data.data);
      })
      .catch(function () {})
      .finally(function () {
        setloading(false);
      });
  }, []);

  const totalemails = history.reduce(function (acc, h) {
    return acc + h.totalCount;
  }, 0);

  const totalsent = history.reduce(function (acc, h) {
    return acc + h.successCount;
  }, 0);

  const totalfailed = history.reduce(function (acc, h) {
    return acc + h.failedCount;
  }, 0);

  const successrate =
    totalemails > 0 ? Math.round((totalsent / totalemails) * 100) : 0;

  const statuscolor = {
    success: "bg-green-500/10 text-green-400 border-green-500/20",
    partial: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    failed: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <Navbar />

      <main className="flex-1 md:ml-60 px-4 md:px-8 py-8 pb-24 md:pb-8">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-white text-2xl md:text-3xl font-bold">Dashboard</h1>
            <p className="text-slate-400 text-sm mt-1">Overview of your email campaigns</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <StatCard
              label="Campaigns"
              value={history.length}
              color="indigo"
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
                  <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
                </svg>
              }
            />
            <StatCard
              label="Total Sent"
              value={totalsent}
              color="green"
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20,6 9,17 4,12" />
                </svg>
              }
            />
            <StatCard
              label="Failed"
              value={totalfailed}
              color="red"
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              }
            />
            <StatCard
              label="Success Rate"
              value={`${successrate}%`}
              color="yellow"
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" />
                </svg>
              }
            />
          </div>

          {/* Quick compose CTA */}
          <div className="bg-gradient-to-r from-indigo-600/20 to-indigo-800/10 border border-indigo-500/20 rounded-2xl p-6 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h2 className="text-white font-semibold text-lg">Ready to send?</h2>
              <p className="text-slate-400 text-sm mt-1">
                Compose a new bulk email campaign in seconds.
              </p>
            </div>
            <button
              onClick={function () { navigate("/compose"); }}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 whitespace-nowrap"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M22 2L11 13" /><path d="M22 2L15 22L11 13L2 9L22 2Z" />
              </svg>
              New Campaign
            </button>
          </div>

          {/* Recent campaigns */}
          <div>
            <h2 className="text-white font-semibold text-lg mb-4">Recent Campaigns</h2>

            {loading ? (
              <div className="flex items-center justify-center py-16">
                <svg className="animate-spin" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6366F1" strokeWidth="2">
                  <path d="M21 12a9 9 0 11-6.219-8.56" />
                </svg>
              </div>
            ) : history.length === 0 ? (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-4">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="1.5">
                    <path d="M22 2L11 13" /><path d="M22 2L15 22L11 13L2 9L22 2Z" />
                  </svg>
                </div>
                <p className="text-slate-400 font-medium">No campaigns yet</p>
                <p className="text-slate-600 text-sm mt-1">Send your first email campaign to see it here.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {history.slice(0, 5).map(function (item) {
                  return (
                    <div
                      key={item._id}
                      className="bg-slate-900 border border-slate-800 rounded-2xl px-5 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-medium truncate">{item.subject}</p>
                        <p className="text-slate-500 text-xs mt-0.5">
                          {new Date(item.sentAt).toLocaleDateString("en-IN", {
                            day: "numeric", month: "short", year: "numeric",
                            hour: "2-digit", minute: "2-digit"
                          })}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-slate-400 text-sm">
                          {item.successCount}/{item.totalCount} sent
                        </span>
                        <span className={`text-xs px-3 py-1 rounded-full border font-medium capitalize ${statuscolor[item.status]}`}>
                          {item.status}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
