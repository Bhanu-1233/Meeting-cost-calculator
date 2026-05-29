import React from "react";
import { formatCurrency } from "../utils/format.js";

function RecommendationPanel({ recommendation, summary, onSaveMeeting }) {
  return (
    <aside className="panel verdict-panel" aria-label="Meeting recommendation">
      <h2>Worth it?</h2>
      <div className={`verdict ${recommendation.className}`.trim()}>
        <strong>{recommendation.title}</strong>
        <span>{recommendation.body}</span>
      </div>
      <dl className="metrics">
        <div>
          <dt>Cost per minute</dt>
          <dd>{formatCurrency(summary.hourlyTotal / 60)}</dd>
        </div>
        <div>
          <dt>Team hours used</dt>
          <dd>{summary.hours.toFixed(1)}h</dd>
        </div>
        <div>
          <dt>Attendees</dt>
          <dd>{summary.attendees}</dd>
        </div>
      </dl>
      <button className="primary-button" type="button" onClick={onSaveMeeting}>
        Save meeting
      </button>
    </aside>
  );
}

export default RecommendationPanel;
