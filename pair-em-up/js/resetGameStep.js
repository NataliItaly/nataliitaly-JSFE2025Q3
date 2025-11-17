import { GAME } from "./variables.js";

export default function resetGameStep() {
  GAME.step.current.value = null;
  GAME.step.current.num = null;
  GAME.step.current.coords[0] = null;
  GAME.step.current.coords[1] = null;
}