import { Heart } from "lucide-react";
import { moodOptions } from "../constants/hydration";

export default function LogPage({ todayLog, onUpdateField, onExport }) {
  return (
    <section className="page active">
      <div className="card hero">
        <div className="card-inner">
          <p className="tiny-label">Daily log</p>
          <h1>How was today?</h1>
          <p className="desc">Select mood and write a private note. This note is stored securely with this account.</p>
        </div>
      </div>

      <div className="card">
        <div className="card-inner">
          <div className="icon-title pink"><Heart size={18} /><h3>Mood + private note</h3></div>
          <div className="mood-grid">
            {moodOptions.map((mood) => (
              <button
                key={mood}
                className={`mood-btn ${todayLog?.mood === mood ? "active" : ""}`}
                type="button"
                onClick={() => onUpdateField({ mood })}
              >
                {mood}
              </button>
            ))}
          </div>

          <textarea
            value={todayLog?.note || ""}
            onChange={(event) => onUpdateField({ note: event.target.value })}
            placeholder="Write one cute daily note..."
          />
        </div>
      </div>

      <div className="button-grid">
        <button className="secondary-btn" type="button" onClick={onExport}>⬇ Export CSV</button>
        <button className="primary-btn" type="button" onClick={() => alert("Saved to database automatically 💙")}>
          ✓ Saved
        </button>
      </div>

      <div className="card">
        <div className="card-inner">
          <div className="quote-box">
            Best rule: <b>1.5 tumbler = success</b>, so no guilt. <b>2 tumblers = bonus</b>, so it feels like achievement.
          </div>
        </div>
      </div>
    </section>
  );
}
