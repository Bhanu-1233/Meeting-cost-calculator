import React from "react";
import { formatCurrency } from "../utils/format.js";

function MeetingHistory({ history, onClearHistory }) {
  return (
    <section className="history-section" aria-label="Past meetings">
      <div className="history-header">
        <h2>Past meetings</h2>
        <button className="text-button" type="button" onClick={onClearHistory}>
          Clear
        </button>
      </div>

      <div className="history-list">
        {history.length === 0 ? (
          <p className="empty-state">Saved meetings will appear here with their cost and recommendation.</p>
        ) : (
          history.map((meeting) => (
            <article className="history-card" key={meeting.id}>
              <strong>{meeting.title}</strong>
              <span>
                {formatCurrency(meeting.cost)} · {meeting.minutes} min · {meeting.attendees} people
              </span>
              <span>{meeting.recommendation}</span>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default MeetingHistory;
