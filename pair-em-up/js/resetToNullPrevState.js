import { GAME } from "./variables.js";

export default function resetToNullPrevState() {
  // reset prev state
  for (let key in GAME.state) {
    GAME.state[key] = null;
  }
}