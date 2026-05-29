function sanitizeNumber(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
}

export function calculateMeeting({ meetingLength, people, agenda }) {
  const minutes = Math.max(1, sanitizeNumber(meetingLength, 1));
  const hourlyTotal = people.reduce((sum, person) => sum + sanitizeNumber(person.hourly), 0);
  const cost = hourlyTotal * (minutes / 60);
  const hours = people.length * (minutes / 60);

  return {
    minutes,
    hourlyTotal,
    cost,
    hours,
    attendees: people.length,
    agendaText: agenda.trim(),
  };
}

export function getRecommendation(summary) {
  const agendaWords = summary.agendaText.split(/\s+/).filter(Boolean).length;
  const costPerAttendee = summary.attendees ? summary.cost / summary.attendees : summary.cost;

  if (summary.attendees === 0) {
    return {
      className: "",
      title: "Add attendees",
      body: "A meeting needs at least one person before it can be judged.",
    };
  }

  if (summary.cost > 500 || summary.hours > 12 || (summary.cost > 250 && agendaWords < 8)) {
    return {
      className: "stop",
      title: "Make this async first",
      body: "The cost is high for the current agenda. Share context, collect decisions, then meet only if there is disagreement.",
    };
  }

  if (summary.cost > 180 || summary.attendees > 6 || agendaWords < 6 || costPerAttendee > 80) {
    return {
      className: "watch",
      title: "Tighten the invite",
      body: "It can be worth it if the agenda names a decision and each attendee has a clear role.",
    };
  }

  return {
    className: "good",
    title: "Worth the time",
    body: "The cost is contained and the agenda points toward a concrete outcome.",
  };
}
