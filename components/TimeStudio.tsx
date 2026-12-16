"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

type Mode = "countdown" | "countup";
type Parts = { days: number; hours: number; minutes: number; seconds: number };

const pad = (value: number) => String(value).padStart(2, "0");
const localDateTime = (date: Date) => {
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
};

function getParts(totalSeconds: number): Parts {
  const safe = Math.max(0, Math.floor(totalSeconds));
  return {
    days: Math.floor(safe / 86400),
    hours: Math.floor((safe % 86400) / 3600),
    minutes: Math.floor((safe % 3600) / 60),
    seconds: safe % 60,
  };
}

export default function TimeStudio() {
  const [mode, setMode] = useState<Mode>("countdown");
  const [title, setTitle] = useState("A moment worth counting");
  const [target, setTarget] = useState("");
  const [start, setStart] = useState("");
  const [now, setNow] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const current = new Date();
    setNow(current.getTime());
    setStart(localDateTime(current));
    const query = new URLSearchParams(window.location.search);
    const sharedMode = query.get("mode");
    const sharedTitle = query.get("title");
    const sharedDate = query.get("date");
    if (sharedMode === "countdown" || sharedMode === "countup") setMode(sharedMode);
    if (sharedTitle) setTitle(sharedTitle);
    if (sharedDate) {
      if (sharedMode === "countup") setStart(sharedDate);
      else setTarget(sharedDate);
    }
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const timestamp = mode === "countdown" ? new Date(target).getTime() : new Date(start).getTime();
  const validDate = Boolean((mode === "countdown" ? target : start) && Number.isFinite(timestamp));
  const difference = validDate
    ? mode === "countdown"
      ? Math.max(0, Math.floor((timestamp - now) / 1000))
      : Math.max(0, Math.floor((now - timestamp) / 1000))
    : 0;
  const parts = useMemo(() => getParts(difference), [difference]);
  const completed = mode === "countdown" && validDate && timestamp <= now;

  const share = useCallback(async () => {
    const url = new URL(window.location.href);
    url.searchParams.set("mode", mode);
    url.searchParams.set("title", title);
    url.searchParams.set("date", mode === "countdown" ? target : start);
    try {
      if (navigator.share) await navigator.share({ title: "Letyar Time", text: title, url: url.toString() });
      else {
        await navigator.clipboard.writeText(url.toString());
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // A dismissed native share sheet is not an error requiring UI feedback.
    }
  }, [mode, title, target, start]);

  const units = [
    { label: "Days", value: String(parts.days).padStart(2, "0") },
    { label: "Hours", value: pad(parts.hours) },
    { label: "Minutes", value: pad(parts.minutes) },
    { label: "Seconds", value: pad(parts.seconds) },
  ];

  return (
    <div className="lt-shell">
      <style jsx global>{`
        .lt-shell { color-scheme: dark; }
        .lt-shell { min-height: 100vh; background: #16130f; color: #f5f0e6; font-family: Arial, sans-serif; }
        .lt-shell * { box-sizing: border-box; }
        .lt-wrap { width: min(1120px, calc(100% - 40px)); margin: 0 auto; }
        .lt-nav { height: 76px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid rgba(245,240,230,.12); }
        .lt-brand { display:flex; gap:12px; align-items:center; font-size:20px; font-weight:750; letter-spacing:-.8px; }
        .lt-mark { width:28px; height:28px; border:2px solid #f5f0e6; border-right-color:transparent; border-radius:5px 0 0 5px; position:relative; }
        .lt-mark:after { content:""; position:absolute; width:6px; height:6px; border-radius:50%; background:#b23a22; right:-5px; top:-4px; }
        .lt-kicker { color:#d9a441; font-size:11px; letter-spacing:2.4px; text-transform:uppercase; font-weight:700; }
        .lt-hero { padding:78px 0 48px; text-align:center; }
        .lt-hero h1 { font-size:clamp(42px,7vw,78px); line-height:.98; letter-spacing:-.065em; max-width:850px; margin:18px auto; font-weight:650; }
        .lt-hero h1 span { color:#d9a441; }
        .lt-sub { color:rgba(245,240,230,.62); font-size:16px; line-height:1.7; max-width:580px; margin:0 auto; }
        .lt-panel { border:1px solid rgba(245,240,230,.14); background:#201c17; border-radius:24px; overflow:hidden; box-shadow:0 30px 90px rgba(0,0,0,.28); }
        .lt-panel-top { display:flex; justify-content:space-between; align-items:center; padding:22px 26px; border-bottom:1px solid rgba(245,240,230,.1); gap:12px; }
        .lt-live { display:flex; align-items:center; gap:8px; color:rgba(245,240,230,.55); font-size:11px; letter-spacing:1.5px; text-transform:uppercase; }
        .lt-dot { width:7px; height:7px; border-radius:50%; background:#d9a441; box-shadow:0 0 14px rgba(217,164,65,.65); }
        .lt-switch { display:flex; gap:5px; background:#15120f; padding:5px; border-radius:12px; }
        .lt-switch button { border:0; color:rgba(245,240,230,.55); background:transparent; padding:10px 15px; border-radius:8px; font-size:13px; cursor:pointer; }
        .lt-switch button[aria-pressed="true"] { background:#d9a441; color:#16130f; font-weight:750; }
        .lt-display { padding:48px 26px 42px; text-align:center; }
        .lt-display-title { color:rgba(245,240,230,.65); font-size:14px; letter-spacing:.3px; margin-bottom:28px; }
        .lt-clock { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:12px; max-width:760px; margin:0 auto; }
        .lt-unit { background:#171410; border:1px solid rgba(245,240,230,.1); border-radius:16px; padding:22px 8px 17px; min-width:0; }
        .lt-number { font-variant-numeric:tabular-nums; font-size:clamp(34px,6vw,66px); line-height:1; letter-spacing:-.06em; font-weight:600; }
        .lt-unit-label { margin-top:13px; color:rgba(245,240,230,.45); font-size:10px; letter-spacing:2px; text-transform:uppercase; }
        .lt-status { color:#d9a441; font-size:12px; margin-top:25px; min-height:18px; letter-spacing:.5px; }
        .lt-controls { display:grid; grid-template-columns:1fr 1fr; gap:18px; padding:25px 26px 28px; border-top:1px solid rgba(245,240,230,.1); background:rgba(0,0,0,.12); }
        .lt-field { display:flex; flex-direction:column; gap:9px; }
        .lt-field label { font-size:11px; color:rgba(245,240,230,.58); letter-spacing:1.2px; text-transform:uppercase; }
        .lt-field input { width:100%; border:1px solid rgba(245,240,230,.17); background:#16130f; color:#f5f0e6; padding:14px 15px; border-radius:10px; outline:none; font:inherit; color-scheme:dark; }
        .lt-field input:focus { border-color:#d9a441; box-shadow:0 0 0 3px rgba(217,164,65,.12); }
        .lt-actions { display:flex; align-items:center; justify-content:space-between; gap:14px; grid-column:1/-1; }
        .lt-note { color:rgba(245,240,230,.4); font-size:12px; line-height:1.5; }
        .lt-share { border:0; background:#b23a22; color:#fff8ef; padding:13px 20px; border-radius:10px; font-weight:700; cursor:pointer; transition:transform .2s,background .2s; }
        .lt-share:hover { background:#ca4a2d; transform:translateY(-1px); }
        .lt-features { display:grid; grid-template-columns:repeat(3,1fr); gap:16px; padding:54px 0 72px; }
        .lt-feature { border-top:1px solid rgba(245,240,230,.18); padding:20px 4px; }
        .lt-feature b { display:block; font-size:15px; margin-bottom:8px; }
        .lt-feature p { margin:0; color:rgba(245,240,230,.5); font-size:13px; line-height:1.65; }
        .lt-footer { border-top:1px solid rgba(245,240,230,.12); padding:24px 0 34px; color:rgba(245,240,230,.38); display:flex; justify-content:space-between; font-size:11px; letter-spacing:.7px; }
        @media(max-width:640px) {
          .lt-wrap { width:min(100% - 28px,1120px); }
          .lt-nav { height:64px; }
          .lt-hero { padding:58px 0 34px; }
          .lt-panel-top { align-items:flex-start; flex-direction:column; padding:18px; }
          .lt-display { padding:34px 14px 30px; }
          .lt-clock { gap:7px; }
          .lt-unit { padding:18px 3px 13px; border-radius:12px; }
          .lt-number { font-size:clamp(27px,8vw,42px); }
          .lt-unit-label { font-size:8px; letter-spacing:1px; }
          .lt-controls { grid-template-columns:1fr; padding:20px 18px; }
          .lt-actions { align-items:stretch; flex-direction:column; }
          .lt-share { width:100%; }
          .lt-features { grid-template-columns:1fr; gap:6px; padding:35px 0 48px; }
          .lt-footer { gap:12px; flex-direction:column; }
        }
      `}</style>

      <div className="lt-wrap">
        <nav className="lt-nav" aria-label="Main navigation">
          <div className="lt-brand"><span className="lt-mark" aria-hidden="true" />letyar<span style={{color:"#d9a441"}}>.</span></div>
          <div className="lt-kicker">A Letyar Labs utility</div>
        </nav>

        <header className="lt-hero">
          <div className="lt-kicker">Time, thoughtfully measured</div>
          <h1>Make every moment <span>count.</span></h1>
          <p className="lt-sub">Count down to what matters. Count up from where it began. A simple, beautifully precise time tool by Letyar Labs.</p>
        </header>

        <section className="lt-panel" aria-label="Countdown and count up timer">
          <div className="lt-panel-top">
            <div className="lt-live"><span className="lt-dot" /> Live time display</div>
            <div className="lt-switch" role="group" aria-label="Timer mode">
              <button type="button" aria-pressed={mode === "countdown"} onClick={() => setMode("countdown")}>Countdown</button>
              <button type="button" aria-pressed={mode === "countup"} onClick={() => setMode("countup")}>Count Up</button>
            </div>
          </div>

          <div className="lt-display">
            <div className="lt-display-title">{title || (mode === "countdown" ? "Counting down to your moment" : "Counting up from your moment")}</div>
            <div className="lt-clock" aria-live="off">
              {units.map((unit) => (
                <div className="lt-unit" key={unit.label}>
                  <div className="lt-number">{unit.value}</div>
                  <div className="lt-unit-label">{unit.label}</div>
                </div>
              ))}
            </div>
            <div className="lt-status">{!validDate ? "SET A DATE TO START YOUR TIMER" : completed ? "THE MOMENT HAS ARRIVED" : mode === "countdown" ? "TIME REMAINING" : "TIME ELAPSED"}</div>
          </div>

          <div className="lt-controls">
            <div className="lt-field">
              <label htmlFor="lt-title">Your moment</label>
              <input id="lt-title" type="text" maxLength={64} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Name this moment" />
            </div>
            <div className="lt-field">
              <label htmlFor="lt-date">{mode === "countdown" ? "Target date & time" : "Start date & time"}</label>
              <input id="lt-date" type="datetime-local" value={mode === "countdown" ? target : start} onChange={(event) => mode === "countdown" ? setTarget(event.target.value) : setStart(event.target.value)} />
            </div>
            <div className="lt-actions">
              <div className="lt-note">Your timer runs in this browser. No account required.<br />Share a link so others can see the same moment.</div>
              <button className="lt-share" type="button" onClick={share}>{copied ? "Link copied" : "Share timer ↗"}</button>
            </div>
          </div>
        </section>

        <section className="lt-features" aria-label="Features">
          <div className="lt-feature"><b>01 / Count down</b><p>Build anticipation for launches, events, birthdays and important milestones.</p></div>
          <div className="lt-feature"><b>02 / Count up</b><p>Track how long a project, relationship or personal milestone has been running.</p></div>
          <div className="lt-feature"><b>03 / Share the moment</b><p>Create a shareable link with your title, timer mode and selected date.</p></div>
        </section>

        <footer className="lt-footer"><span>© {new Date().getFullYear()} LETYAR LABS</span><span>EVERY BUILD CARRIES A FINGERPRINT.</span></footer>
      </div>
    </div>
  );
}
