import { allowedNotes } from "./constants.js";

export default function validateNotes(text) {
  const notes = text.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return notes.length > 0 && notes.every(note => allowedNotes.includes(note));
}