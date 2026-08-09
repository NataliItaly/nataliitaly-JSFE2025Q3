import { allowedNotes } from "./constants.js";

export default function highlightNotes(text) {
  const notes = text.trim().toLowerCase().split(/\s+/);

  const highlightedNotes = notes
    .filter(n => n.length > 0)
    .map(note => {
      if (allowedNotes.includes(note)) {
        return `<span class="note--valid" data-note="${note}">${note}</span>`;
      } else {
        return `<span class="note--invalid">${note}</span>`;
      }
    })
    .join(' ');
  return highlightedNotes;
}