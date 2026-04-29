import { Droplets, LogOut, Sprout, Flame } from "lucide-react";
import {
  BONUS_TARGET_LITERS,
  BONUS_TARGET_TUMBLERS,
  SUCCESS_TARGET_LITERS,
  SUCCESS_TARGET_TUMBLERS,
  TUMBLER_LITERS,
  dailyMessages,
  getLevel,
} from "../constants/hydration";
import { formatDisplayDate, todayKey } from "../utils/date";

export default function HomePage({ todayLog, streak, onAddWater, onReset, onSignOut }) {
  const tumblers = Number(todayLog?.tumblers || 0);
  const liters = +(tumblers * TUMBLER_LITERS).toFixed(2);
  const progress = Math.min((tumblers / SUCCESS_TARGET_TUMBLERS) * 100, 100);
  const maxProgress = Math.min((tumblers / BONUS_TARGET_TUMBLERS) * 100, 100);
  const level = getLevel(tumblers);
  const message = dailyMessages[new Date().getDate() % dailyMessages.length];

  return (
    <section className="page active">
      <div className="card hero">
        <div className="card-inner">
          <div className="row-between">
            <div>
              <p className="tiny-label">Tracker</p>
              <h1>Drashti’s Hydration</h1>
            </div>
            <button className="icon-button" onClick={onSignOut} title="Logout" type="button">
              <LogOut size={20} />
            </button>
          </div>
          <p className="desc">
            Daily success target is <b>{SUCCESS_TARGET_TUMBLERS} tumblers ({SUCCESS_TARGET_LITERS} L)</b>. Bonus target is{" "}
            <b>{BONUS_TARGET_TUMBLERS} tumblers ({BONUS_TARGET_LITERS} L)</b>.
          </p>
        </div>
      </div>

      <div className="card">
        <div className="card-inner">
          <div className="row-between">
            <div>
              <p className="date-label">Today · {formatDisplayDate(todayKey())}</p>
              <h2 className="intake-value">{tumblers}</h2>
              <p className="liter-label">tumblers = {liters} L</p>
            </div>
            <div className={`level-pill ${level.className}`}>
              <div className="level-emoji">{level.emoji}</div>
              <div className="level-title">{level.label}</div>
            </div>
          </div>

          <div className="progress-box">
            <div className="progress-meta">
              <span>Success goal progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <p className="progress-note">{level.note}</p>
          </div>

          <div className="action-grid">
            <button className="action-btn btn-sky" onClick={() => onAddWater(0.25)}>+ ¼</button>
            <button className="action-btn btn-sky-dark" onClick={() => onAddWater(0.5)}>+ ½</button>
            <button className="action-btn btn-blue" onClick={() => onAddWater(1)}>+ 1</button>
            <button className="action-btn btn-muted" onClick={() => onAddWater(-0.25)}>− ¼</button>
          </div>

          <button className="reset-btn" onClick={onReset}>↻ Reset today</button>
        </div>
      </div>

      <div className="two-grid">
        <div className="card mini-card">
          <div className="card-inner">
            <div className="mini-title orange"><Flame size={18} /> <span>Streak</span></div>
            <p className="mini-number">{streak}</p>
            <p className="mini-sub">Goal days in a row</p>
          </div>
        </div>

        <div className="card mini-card">
          <div className="card-inner">
            <div className="mini-title emerald"><Sprout size={18} /> <span>Plant</span></div>
            <div className="plant-box">
              <div className="plant" style={{ height: `${35 + maxProgress * 0.65}px` }} />
            </div>
          </div>
        </div>
      </div>

      <div className="card message-card">
        <div className="card-inner">
          <div className="icon-title"><Droplets size={18} /><h3>Today’s message</h3></div>
          <p className="message-text">{message}</p>
          <div className="badge-row">
            <div className={`badge ${tumblers >= 1 ? "active" : ""}`}>1 tumbler</div>
            <div className={`badge ${tumblers >= 1.5 ? "active" : ""}`}>Goal 1.5</div>
            <div className={`badge ${tumblers >= 2 ? "active" : ""}`}>Queen 2</div>
          </div>
        </div>
      </div>
    </section>
  );
}
