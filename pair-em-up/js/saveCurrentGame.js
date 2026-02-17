import { GAME } from "./variables.js";

export default function saveCurrentGame() {
  localStorage.setItem('currentGame', JSON.stringify(GAME));
}