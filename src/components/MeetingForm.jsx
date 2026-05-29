import React from "react";
import PersonRow from "./PersonRow.jsx";

function MeetingForm({
  agenda,
  meetingLength,
  meetingTitle,
  people,
  onAddPerson,
  onAgendaChange,
  onLengthChange,
  onRemovePerson,
  onTitleChange,
  onUpdatePerson,
}) {
  return (
    <form className="panel meeting-form">
      <div className="field-group two-cols">
        <label>
          Meeting title
          <input
            type="text"
            value={meetingTitle}
            maxLength="60"
            onChange={(event) => onTitleChange(event.target.value)}
          />
        </label>
        <label>
          Length in minutes
          <input
            type="number"
            min="1"
            step="5"
            value={meetingLength}
            onChange={(event) => onLengthChange(Number(event.target.value) || 1)}
          />
        </label>
      </div>

      <label>
        One-line agenda
        <textarea
          rows="3"
          maxLength="220"
          value={agenda}
          onChange={(event) => onAgendaChange(event.target.value)}
        />
      </label>

      <div className="toolbar">
        <h2>People</h2>
        <button
          className="icon-button"
          type="button"
          aria-label="Add person"
          title="Add person"
          onClick={onAddPerson}
        >
          <span aria-hidden="true">+</span>
        </button>
      </div>

      <div className="people-list" aria-live="polite">
        {people.map((person) => (
          <PersonRow
            key={person.id}
            person={person}
            onRemove={onRemovePerson}
            onUpdate={onUpdatePerson}
          />
        ))}
      </div>
    </form>
  );
}

export default MeetingForm;
