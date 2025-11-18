import addNumbersBtn from "./addNumbersBtn.js";
import createElement from "./createElement.js";
import createShuffleBtn from "./createShuffleBtn.js";

export default function createToolsPanel() {
  const tools = createElement('div', 'tools', '', [{id: 'tools-panel'}]);
  const addNumBtn = addNumbersBtn();
  const shuffleBtn = createShuffleBtn();

  tools.append(addNumBtn, shuffleBtn);

  return tools;
}