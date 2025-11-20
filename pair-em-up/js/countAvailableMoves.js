import { GAME, RULES } from "./variables.js";

export default function countAvailableMoves(arr=GAME.digitsArr, cols=RULES.colsNumber) {
    let count = 0;

    for (let i = 0; i < arr.length; i++) {
        const val1 = arr[i];
        if (val1 === '' || val1 === null || val1 === undefined) continue;

        for (let j = i + 1; j < arr.length; j++) {
            const val2 = arr[j];
            if (val2 === '' || val2 === null || val2 === undefined) continue;

            const isDoubleFive = val1 == 5 && val2 == 5;
            const isIdentical = !isDoubleFive && val1 == val2;
            const isSum10 = !isDoubleFive && Number(val1) + Number(val2) === 10;

            if (!(isDoubleFive || isIdentical || isSum10)) continue;

            // --- Horisontal check ---
            const inSameRow = Math.floor(i / cols) === Math.floor(j / cols);

            if (inSameRow) {
                const between = arr.slice(i, j + 1).filter(n => n !== '').length;
                if (between === 2) {
                    count++;
                    continue;
                }
            }

            // --- Vertical check ---
            const x1 = i % cols;
            const x2 = j % cols;

            if (x1 === x2) {
                const vertical = [];
                for (let k = i; k <= j; k += cols) {
                    vertical.push(arr[k]);
                }

                if (vertical.filter(n => n !== '').length === 2) {
                    count++;
                    continue;
                }
            }
        }
    }

    return count;
}
