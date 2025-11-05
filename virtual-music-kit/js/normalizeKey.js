import { ruToEnMap } from "./constants.js";

export default function normalizeKey(key) {
  const lower = key.toLowerCase();
  return ruToEnMap[lower] || lower;
}
