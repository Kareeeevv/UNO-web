//@ts-check

/**
 * 
 * @param {NodeListOf<HTMLSpanElement>} sumCounters 
 * @param {NodeListOf<HTMLButtonElement>} sumAdds_2 
 * @param {NodeListOf<HTMLButtonElement>} sumAdds_4 
 * @param {NodeListOf<HTMLButtonElement>} sumAdds_6 
 * @param {NodeListOf<HTMLButtonElement>} sumAdds_10
 * @param {NodeListOf<HTMLButtonElement>} sumResets
 */
export function sumsListeners(
    sumCounters,
    sumAdds_2,
    sumAdds_4,
    sumAdds_6,
    sumAdds_10,
    sumResets
) {
    for (let i = 0; i < sumCounters.length ; i++) {
        sumAdds_2[i].addEventListener("click", () => {
            let actualSum = Number(sumCounters[i].textContent);
            actualSum += 2;
            sumCounters[i].textContent = String(actualSum);
        });

        sumAdds_4[i].addEventListener("click", () => {
            let actualSum = Number(sumCounters[i].textContent);
            actualSum += 4;
            sumCounters[i].textContent = String(actualSum);
        });

        sumAdds_6[i].addEventListener("click", () => {
            let actualSum = Number(sumCounters[i].textContent);
            actualSum += 6;
            sumCounters[i].textContent = String(actualSum);
        });

        sumAdds_10[i].addEventListener("click", () => {
            let actualSum = Number(sumCounters[i].textContent);
            actualSum += 10;
            sumCounters[i].textContent = String(actualSum);
        });

        sumResets[i].addEventListener("click", () => {
            let actualSum = Number(sumCounters[i].textContent);
            actualSum = 0;
            sumCounters[i].textContent = String(actualSum);
        });
    }
}