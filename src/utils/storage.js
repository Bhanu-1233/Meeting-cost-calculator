const historyKey = "savedMeetings";

export function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(historyKey) || "[]");
  } catch {
    return [];
  }
}

export function saveHistory(history) {
  localStorage.setItem(historyKey, JSON.stringify(history));
}
