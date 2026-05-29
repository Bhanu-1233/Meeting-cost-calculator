import React, { useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import MeetingForm from "./components/MeetingForm.jsx";
import RecommendationPanel from "./components/RecommendationPanel.jsx";
import MeetingHistory from "./components/MeetingHistory.jsx";
import { calculateMeeting, getRecommendation } from "./utils/meeting.js";
import { loadHistory, saveHistory } from "./utils/storage.js";

const initialPeople = [
  { id: crypto.randomUUID(), name: "Avery", hourly: 95 },
  { id: crypto.randomUUID(), name: "Sam", hourly: 70 },
  { id: crypto.randomUUID(), name: "Mina", hourly: 85 },
];

function App() {
  const [meetingTitle, setMeetingTitle] = useState("Product planning sync");
  const [meetingLength, setMeetingLength] = useState(30);
  const [agenda, setAgenda] = useState("Decide launch scope, owners, and next actions.");
  const [people, setPeople] = useState(initialPeople);
  const [history, setHistory] = useState(loadHistory);

  const summary = useMemo(
    () => calculateMeeting({ meetingLength, people, agenda }),
    [agenda, meetingLength, people],
  );

  const recommendation = useMemo(() => getRecommendation(summary), [summary]);

  function addPerson() {
    setPeople((currentPeople) => [
      ...currentPeople,
      { id: crypto.randomUUID(), name: "New person", hourly: 60 },
    ]);
  }

  function updatePerson(id, field, value) {
    setPeople((currentPeople) =>
      currentPeople.map((person) =>
        person.id === id
          ? { ...person, [field]: field === "hourly" ? Number(value) || 0 : value }
          : person,
      ),
    );
  }

  function removePerson(id) {
    setPeople((currentPeople) => currentPeople.filter((person) => person.id !== id));
  }

  function handleSaveMeeting() {
    const nextHistory = [
      {
        id: crypto.randomUUID(),
        title: meetingTitle.trim() || "Untitled meeting",
        cost: summary.cost,
        minutes: summary.minutes,
        attendees: summary.attendees,
        recommendation: recommendation.title,
      },
      ...history,
    ].slice(0, 9);

    setHistory(nextHistory);
    saveHistory(nextHistory);
  }

  function handleClearHistory() {
    setHistory([]);
    saveHistory([]);
  }

  return (
    <main className="app-shell">
      <section className="workspace" aria-label="Meeting cost calculator">
        <Header totalCost={summary.cost} />

        <section className="meeting-grid">
          <MeetingForm
            agenda={agenda}
            meetingLength={meetingLength}
            meetingTitle={meetingTitle}
            people={people}
            onAddPerson={addPerson}
            onAgendaChange={setAgenda}
            onLengthChange={setMeetingLength}
            onRemovePerson={removePerson}
            onTitleChange={setMeetingTitle}
            onUpdatePerson={updatePerson}
          />

          <RecommendationPanel
            recommendation={recommendation}
            summary={summary}
            onSaveMeeting={handleSaveMeeting}
          />
        </section>

        <MeetingHistory history={history} onClearHistory={handleClearHistory} />
      </section>
    </main>
  );
}

export default App;
