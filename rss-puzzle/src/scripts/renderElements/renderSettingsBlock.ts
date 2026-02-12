import { createElement } from "../utils/createElement";
import { setCurrentLevel, getCurrentLevel, setCurrentRound, getCurrentRound, getCurrentSentence } from "../helpers/levelState";
import { renderGame } from "./renderGame";

export function renderSettingsBlock(roundsCount: number): HTMLElement {
  const settingsBlock = createElement({tag: 'div', className: 'settinds__block', id:'settings-block'});

  const selectBlock = createElement({tag: 'div', className: 'select__block', id:'select-block'});
  const levelSelect = createElement({tag: 'select', className: 'select', id:'select-level'});
  const levelsCount = 6;
  for (let i = 0; i < levelsCount + 1; i++) {
    const option = createElement({tag: 'option', className: 'select__round-option'}) as HTMLOptionElement;
    option.value = i === 0 ? '' : String(i);
    option.textContent = i === 0 ? 'Select Level' : String(i)
    levelSelect.append(option);
  }
  levelSelect.addEventListener('change', async function (event) {
    const opt = event.target as HTMLOptionElement;
    const newLevel = opt.value;
    console.log('from select', newLevel)
    if (!newLevel) return;
    setCurrentLevel(Number(opt.value));
    setCurrentRound(1); // reset rounds from 1

    await renderGame();
  });

  const roundSelect = createElement({tag: 'select', className: 'select', id:'select-round'});
  const roundsQuantity = roundsCount;
  for (let i = 0; i < roundsQuantity + 1; i++) {
    const option = createElement({tag: 'option', className: 'select__round-option'}) as HTMLOptionElement;
    option.dataset.round = String(i + 1);
    option.value = i === 0 ? '' : String(i);
    option.textContent = i === 0 ? 'Select Round' : String(i)
    roundSelect.append(option);
  }
  roundSelect.addEventListener('change', async function (event) {
    const opt = event.target as HTMLOptionElement;
    const newRound = opt.value;

    if (!newRound) return;
    setCurrentRound(Number(opt.value));

    await renderGame();
  });

  const settingsTitleBlock = createElement({tag: 'div', className: 'settings__title-block', id:'settings-title-block'});
  const settingsLevelTitle = createElement({tag: 'h2', className: 'settings__title', id: 'settings-level-title', text: `Level ${getCurrentLevel()}`});
  const settingsRoundTitle = createElement({tag: 'h2', className: 'settings__title', id: 'settings-round-title', text: `Round ${getCurrentRound()}`});
  const settingsSentenceTitle = createElement({tag: 'h2', className: 'settings__title', id: 'settings-sentence-title', text: `Sentence ${getCurrentSentence() + 1}`});

  settingsTitleBlock.append(settingsLevelTitle, settingsRoundTitle, settingsSentenceTitle);

  selectBlock.append(levelSelect, roundSelect);
  settingsBlock.append(selectBlock, settingsTitleBlock);
  return settingsBlock;
}

/* const roundTitle = document.getElementById('settings-round-title') as HTMLElement | null;
    if (roundTitle) {
      roundTitle.textContent = `Round ${opt.value}`;
    } */

/* const levelTitle = document.getElementById('settings-level-title') as HTMLElement | null;
    if (levelTitle) {
      levelTitle.textContent = `Level ${opt.value}`;
    } */