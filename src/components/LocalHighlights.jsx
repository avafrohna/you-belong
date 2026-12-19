import { useEffect, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { currentHighlights } from "../data/local-highlights.js";
import { sanDiegoDay } from "../lib/events.js";

export function LocalHighlights() {
  const [today, setToday] = useState(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const update = () => setToday(sanDiegoDay());
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);
  const highlights = currentHighlights(today);
  return (
    <aside className="local-highlights" data-paused={paused || undefined} aria-label="San Diego local events">
      <div className="local-highlights-window" id="local-highlights-list" onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.scrollLeft = 0;
      }}>
        <div className="local-highlights-track" style={{ animationDuration: `${highlights.length * 17.5}s` }}>
          {[false, true].map((duplicate) => (
            <ul className={duplicate ? "local-highlights-copy" : undefined} key={String(duplicate)} aria-hidden={duplicate || undefined}>
              {highlights.map((item) => (
                <li key={item.url}>
                  <a href={item.url} target="_blank" rel="noreferrer" tabIndex={duplicate ? -1 : undefined} aria-label={`${item.name} — ${item.schedule}. Opens in a new tab.`}>
                    <strong>{item.name}</strong><span>{item.schedule}</span><ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                  <svg className="local-highlights-dot" width="6" height="6" viewBox="0 0 6 6" aria-hidden="true" focusable="false">
                    <circle cx="3" cy="3" r="3" fill="currentColor" />
                  </svg>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        className="local-highlights-toggle"
        type="button"
        aria-controls="local-highlights-list"
        aria-label={paused ? "Resume event ticker" : "Pause event ticker"}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
      </button>
    </aside>
  );
}
