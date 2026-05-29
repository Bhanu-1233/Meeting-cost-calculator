import React from "react";

function PersonRow({ person, onRemove, onUpdate }) {
  return (
    <div className="person-row">
      <label>
        Name
        <input
          type="text"
          value={person.name}
          maxLength="40"
          aria-label="Person name"
          onChange={(event) => onUpdate(person.id, "name", event.target.value)}
        />
      </label>
      <label>
        Hourly cost
        <input
          type="number"
          min="0"
          step="5"
          value={person.hourly}
          aria-label="Hourly cost"
          onChange={(event) => onUpdate(person.id, "hourly", event.target.value)}
        />
      </label>
      <button
        className="remove-button"
        type="button"
        aria-label={`Remove ${person.name || "person"}`}
        title="Remove person"
        onClick={() => onRemove(person.id)}
      >
        &times;
      </button>
    </div>
  );
}

export default PersonRow;
