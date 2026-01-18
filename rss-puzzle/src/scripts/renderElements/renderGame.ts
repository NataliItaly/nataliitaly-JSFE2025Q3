import { loadLevelData } from "../helpers/loadLevelData";
import { renderSentence } from "./renderSentence";
import { Sentence } from "./renderSentence";
import { applyWordsBackground } from "../utils/applyWordsBackground";
import { shuffleArray } from "../utils/shuffleArray";
import { setIsGuess, onDragStart, onDragEnd, enableDrag } from "../helpers/dragHandlers";
import { renderAudioBlock } from "./renderAudioBlock";
import { renderHintsBlock } from "./renderHintsBlock";
import { renderSourceBlock } from "./renderSourceBlock";
import { renderWordElement } from "./renderWordElement";
import { renderResultBlock } from "./renderResultBlock";
import { renderButtonsBlock } from "./renderButtonsBlock";
import { RoundResultWords, getGameRoundCount, setNewGameRound, getCurrentRoundWords, setGameWord, deleteGameWord, setRoundComplete, setRoundWin } from "../helpers/gameResultState";
import { getCurrentLevel, getCurrentRound } from "../helpers/levelState";
import { renderSettingsBlock } from "./renderSettingsBlock";
import { getGameContent } from "../helpers/gameRoot";

export async function renderGame() {
  //const gameContent = document.getElementById('game-content') as HTMLElement | null;
  //console.log(gameContent)
  //if (!gameContent) return;
  //gameContent.innerHTML = '';

  const level = getCurrentLevel();
  const round = getCurrentRound();
  console.log('level', level, 'round', round);

  const data = await loadLevelData(level);
  // get how many rounds in current level
  const roundsCount = data.roundsCount;
  const game = data.rounds;

  const settingsBlock = renderSettingsBlock(roundsCount);

  // get choosen round
  const currentDataIndex = round ? round - 1 : 0;
  const currentRoundData = game[currentDataIndex];
  if (!currentRoundData) return;

  // set new game round
  setNewGameRound();
  // const currentDataIndex = getGameRoundCount() ? getGameRoundCount() - 1 : 0;
  // current round from data
  const currentRound = game[currentDataIndex];
  if (!currentRound) return;

  let currentQuestionIndex = 0;
  const currentData: Sentence = currentRound.words[currentQuestionIndex];
  if (!currentData) return;

  const correctWords: string[] = currentData.textExample.split(' ');

  const orderedArr = currentData.textExample.split(' ');
  // correct words array with puzzle bg, conserve and not put in DOM
  const originalWordElements: HTMLElement[] = orderedArr.map((word, i, arr) => {
    const wordEl = renderWordElement(word);
    wordEl.dataset.count = String(i);
    if (i === 0) {
      wordEl.dataset.position = 'first';
    }
    if (i === arr.length - 1) {
      wordEl.dataset.position = 'last';
    }
    wordEl.style.zIndex = String((arr.length - 1 - Number(wordEl.dataset.count)) * 10);
    return wordEl;
  });

  // shuffled sentence for show to user
  const shuffledWordElements = shuffleArray(originalWordElements.map(el => el.cloneNode(true) as HTMLElement));
  shuffledWordElements.forEach(enableDrag);
  const randomWordsSentence = renderSentence(shuffledWordElements);

  const resultBlock = renderResultBlock(correctWords);
  const buttonsBlock = renderButtonsBlock(correctWords, originalWordElements);
  const hintsBlock = renderHintsBlock(currentData.textExampleTranslate);
  const audioBlock = renderAudioBlock(currentData.audioExample);
  const sourceBlock = renderSourceBlock(currentDataIndex, correctWords);
  sourceBlock.append(randomWordsSentence);

  const gameContent = getGameContent();
  if (gameContent) {
    //gameContent.append(settingsBlock, audioBlock, hintsBlock, sourceBlock, resultBlock, buttonsBlock);
    gameContent.replaceChildren(settingsBlock, audioBlock, hintsBlock, sourceBlock, resultBlock, buttonsBlock)
  }

  // apply background for word elements after they appeared in DOM
  applyWordsBackground(randomWordsSentence);
}

