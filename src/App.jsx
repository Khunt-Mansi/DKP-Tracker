import { useEffect, useMemo, useState } from "react";
import AdminDashboard from "./components/AdminDashboard";
import AuthPage from "./components/AuthPage";
import BottomNav from "./components/BottomNav";
import HistoryPage from "./components/HistoryPage";
import HomePage from "./components/HomePage";
import InsightsPage from "./components/InsightsPage";
import LogPage from "./components/LogPage";
import { BONUS_TARGET_TUMBLERS, SUCCESS_TARGET_TUMBLERS } from "./constants/hydration";
import { getAllHydrationLogs } from "./services/adminService";
import { getSession, signOut } from "./services/authService";
import { deleteLog, emptyLog, getLogs, upsertTodayLog } from "./services/hydrationService";
import { todayKey } from "./utils/date";

const ADMIN_EMAIL = (import.meta.env.VITE_ADMIN_EMAIL || "").toLowerCase();

function calculateStreak(logs) {
  const map = new Map(logs.map((log) => [log.log_date, Number(log.tumblers || 0)]));
  const current = new Date(`${todayKey()}T00:00:00`);
  let count = 0;

  for (let i = 0; i < 3650; i += 1) {
    const d = new Date(current);
    d.setDate(current.getDate() - i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const key = `${yyyy}-${mm}-${dd}`;

    if ((map.get(key) || 0) >= SUCCESS_TARGET_TUMBLERS) count += 1;
    else break;
  }

  return count;
}

function exportCsv(logs) {
  const rows = [
    ["Date", "Tumblers", "Liters", "Goal Completed", "Mood", "Note"],
    ...logs
      .slice()
      .reverse()
      .map((log) => [
        log.log_date,
        Number(log.tumblers || 0).toFixed(2),
        Number(log.liters || Number(log.tumblers || 0) * 1.2).toFixed(2),
        Number(log.tumblers || 0) >= SUCCESS_TARGET_TUMBLERS ? "Yes" : "No",
        log.mood || "",
        (log.note || "").replaceAll("\n", " "),
      ]),
  ];

  const csv = rows
    .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `drashti-hydration-${todayKey()}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function App() {
  const [session, setSession] = useState(null);
  const [page, setPage] = useState("home");
  const [logs, setLogs] = useState([]);
  const [adminLogs, setAdminLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");

  const isAdmin = Boolean(session?.user?.email && session.user.email.toLowerCase() === ADMIN_EMAIL);
  const todayLog = useMemo(() => logs.find((log) => log.log_date === todayKey()) || emptyLog(), [logs]);
  const streak = useMemo(() => calculateStreak(logs), [logs]);

  async function loadSessionAndLogs() {
    try {
      setLoading(true);
      const activeSession = await getSession();
      setSession(activeSession);

      if (activeSession) {
        const data = await getLogs();
        setLogs(data);

        const loggedInEmail = activeSession.user?.email?.toLowerCase();
        if (loggedInEmail && loggedInEmail === ADMIN_EMAIL) {
          const allData = await getAllHydrationLogs();
          setAdminLogs(allData);
        }
      }
    } catch (error) {
      setNotice(error.message || "Unable to load data.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSessionAndLogs();
  }, []);

  async function refreshLogs() {
    const data = await getLogs();
    setLogs(data);

    if (isAdmin) {
      const allData = await getAllHydrationLogs();
      setAdminLogs(allData);
    }
  }

  async function updateToday(partial) {
    if (!session?.user?.id) return;

    const next = {
      tumblers: Number(todayLog.tumblers || 0),
      mood: todayLog.mood || "",
      note: todayLog.note || "",
      ...partial,
    };

    next.tumblers = Math.max(0, Math.min(BONUS_TARGET_TUMBLERS, Number(next.tumblers || 0)));

    try {
      const saved = await upsertTodayLog({
        userId: session.user.id,
        tumblers: next.tumblers,
        mood: next.mood,
        note: next.note,
      });

      setLogs((prev) => {
        const withoutToday = prev.filter((log) => log.log_date !== todayKey());
        return [saved, ...withoutToday].sort((a, b) => b.log_date.localeCompare(a.log_date));
      });

      if (isAdmin) {
        const allData = await getAllHydrationLogs();
        setAdminLogs(allData);
      }
    } catch (error) {
      setNotice(error.message || "Unable to save today's log.");
    }
  }

  async function handleAddWater(amount) {
    await updateToday({
      tumblers: Number((Number(todayLog.tumblers || 0) + amount).toFixed(2)),
    });
  }

  async function handleReset() {
    const ok = window.confirm("Reset today's entry?");
    if (!ok) return;
    await updateToday({ tumblers: 0, mood: "", note: "" });
  }

  async function handleDelete(id) {
    const ok = window.confirm("Delete this history record?");
    if (!ok) return;

    try {
      await deleteLog(id);
      await refreshLogs();
    } catch (error) {
      setNotice(error.message || "Unable to delete record.");
    }
  }

  async function handleSignOut() {
    await signOut();
    setSession(null);
    setLogs([]);
    setAdminLogs([]);
    setPage("home");
  }

  if (loading) {
    return <div className="loading-screen">Loading tracker...</div>;
  }

  if (!session) {
    return <AuthPage onAuthSuccess={loadSessionAndLogs} />;
  }

  return (
    <>
      <main className="app-shell">
        {notice && (
          <div className="notice">
            <span>{notice}</span>
            <button onClick={() => setNotice("")}>×</button>
          </div>
        )}

        {page === "home" && (
          <HomePage
            todayLog={todayLog}
            streak={streak}
            onAddWater={handleAddWater}
            onReset={handleReset}
            onSignOut={handleSignOut}
          />
        )}

        {page === "log" && (
          <LogPage
            todayLog={todayLog}
            onUpdateField={updateToday}
            onExport={() => exportCsv(logs)}
          />
        )}

        {page === "insights" && (
          <InsightsPage
            logs={logs}
            todayTumblers={Number(todayLog.tumblers || 0)}
            streak={streak}
          />
        )}

        {page === "history" && (
          <HistoryPage logs={logs} onDelete={handleDelete} />
        )}

        {page === "admin" && isAdmin && (
          <AdminDashboard logs={adminLogs} />
        )}

        {page === "admin" && !isAdmin && (
          <div className="card">
            <div className="card-inner">
              <h2>Access denied</h2>
              <p className="desc">This dashboard is only available for admin.</p>
            </div>
          </div>
        )}
      </main>

      <BottomNav activePage={page} onChange={setPage} isAdmin={isAdmin} />
    </>
  );
}
