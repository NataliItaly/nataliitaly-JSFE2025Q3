export async function loadLevelData(level: number) {
  const response = await fetch(`./assets/data/wordCollectionLevel${level}.json`);
  return response.json();
}