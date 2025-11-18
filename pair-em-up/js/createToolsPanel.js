import addNumbersBtn from "./addNumbersBtn.js";
import createElement from "./createElement.js";
import createEraseBtn from "./createEraseBtn.js";
import createShuffleBtn from "./createShuffleBtn.js";
import createUndoBtn from "./createUndoBtn.js";

export default function createToolsPanel() {
  const tools = createElement('div', 'tools', '', [{id: 'tools-panel'}]);
  const addNumBtn = addNumbersBtn();
  const shuffleBtn = createShuffleBtn();
  const eraseBtn = createEraseBtn();
  const undoBtn = createUndoBtn();

  tools.append(addNumBtn, shuffleBtn, eraseBtn, undoBtn);

  return tools;
}