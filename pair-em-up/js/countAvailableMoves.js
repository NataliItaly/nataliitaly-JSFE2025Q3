import { GAME, RULES } from "./variables.js";

export default function countAvailableMoves(arr=GAME.digitsArr, cols=RULES.colsNumber) {
  const rows = Math.ceil(arr.length / cols);
  let count = 0;

   for (let row = 0; row < rows; row++) {
        const lineStart = row * cols;
        const lineEnd = (row + 1) * cols;

        // собираем индексы с числами
        const indices = [];
        for (let i = lineStart; i < lineEnd; i++) {
            if (arr[i] !== '' && arr[i] !== null && arr[i] !== undefined) indices.push(i);
        }

        // проверяем все комбинации
        for (let i = 0; i < indices.length - 1; i++) {
            for (let j = i + 1; j < indices.length; j++) {
                const start = indices[i];
                const end = indices[j];
                const a = Number(arr[start]);
                const b = Number(arr[end]);
                const segment = arr.slice(start, end + 1);

                if (segment.filter(x => x !== '' && x !== null && x !== undefined).length === 2) {
                    if ((a === 5 && b === 5) ||          // двойка пятёрок
                        (a === b && !(a === 5 && b === 5)) || // идентичные числа
                        (a + b === 10 && !(a === 5 && b === 5)) // сумма = 10
                    ) {
                        count++;
                    }
                }
            }
        }
    }

    // --- Вертикальные пары ---
    for (let col = 0; col < cols; col++) {
        // собираем индексы с числами в колонке
        const indices = [];
        for (let row = 0; row < rows; row++) {
            const idx = row * cols + col;
            if (arr[idx] !== '' && arr[idx] !== null && arr[idx] !== undefined) indices.push(idx);
        }

        // проверяем все комбинации
        for (let i = 0; i < indices.length - 1; i++) {
            for (let j = i + 1; j < indices.length; j++) {
                const start = indices[i];
                const end = indices[j];
                const a = Number(arr[start]);
                const b = Number(arr[end]);
                const colPath = [];
                for (let k = start; k <= end; k += cols) colPath.push(arr[k]);

                if (colPath.filter(x => x !== '' && x !== null && x !== undefined).length === 2) {
                    if ((a === 5 && b === 5) ||
                        (a === b && !(a === 5 && b === 5)) ||
                        (a + b === 10 && !(a === 5 && b === 5))
                    ) {
                        count++;
                    }
                }
            }
        }
    }
  return count;
}
