export async function loadLevelData(level: number) {
  const response = await fetch(
    `./assets/data/wordCollectionLevel${level}.json`,
  );
  return response.json();
}

export async function loadLevelRoundSData(level: number, round: number) {
  const response = await fetch(
    `./assets/data/wordCollectionLevel${level}.rounds[${round}].words.json`,
  );
  return response.json();
}
