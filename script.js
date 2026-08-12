//@ts-check

document.addEventListener("DOMContentLoaded", function() {
    const MAIN = /**@type {HTMLDivElement}*/(document.querySelector("#main"));

    const actualRound = /**@type {HTMLSpanElement}*/(document.querySelector("span#actual_round"));
    const actualPlaySpan = /**@type {HTMLSpanElement}*/(document.querySelector("span#actual_play"));
    let actualPlay = Number(actualPlaySpan.textContent[15]);

    const playersInput = /**@type {HTMLInputElement}*/(document.querySelector("#players > input"));
    const playersBtn = /**@type {HTMLButtonElement}*/(document.querySelector("#players > button"));
    /**@type {number}*/
    let players = 0;

    /**
     * 
     * @param {KeyboardEvent | PointerEvent} e
     */
    const playersListener = (e) => {
        if (e instanceof KeyboardEvent)
            if (e.key !== "Enter") return;

        if (playersInput.value !== "") {
            players = Number(playersInput.value);
            actualPlaySpan.textContent = `Jugada actual: ${actualPlay} / ${players}`;
        }
    }

    playersInput.addEventListener("keypress", playersListener);
    playersBtn.addEventListener("click", playersListener);

    const cardCounter = /**@type {HTMLSpanElement}*/(document.getElementById("counter"));
    const counterButton = /**@type {HTMLButtonElement}*/(document.querySelector("#card_counter > .add"));
    const counterSuccess = /**@type {HTMLDivElement}*/(document.querySelector(".basic_green"));

    const cardAcc = /**@type {HTMLSpanElement}*/(document.getElementById("acceleration"));
    const accButton = /**@type {HTMLButtonElement}*/(document.querySelector("#card_acceleration > .add"));

    counterButton.addEventListener("click", () => {
        let actualCounter = Number(cardCounter.textContent);
        if (actualCounter >= Number(cardAcc.textContent)) {
            actualCounter = 0;

            counterSuccess.style.display = "block";
            counterSuccess.style.animation = "Pulse 1s ease-out forwards";

            if (actualPlaySpan.textContent[19] !== "X"){
                if (actualPlay < players){
                    actualPlaySpan.textContent = `Jugada actual: ${++actualPlay} / ${players}`

                } else {
                    actualRound.textContent = `Ronda actual: ${Number(actualRound.textContent[14]) + 1}`
                    actualPlay = 0;
                    actualPlaySpan.textContent = `Jugada actual: ${++actualPlay} / ${players}`
                }
            }

            setTimeout(() => {
                counterSuccess.style.display = "none";
            }, 1000);

        } else {
            actualCounter++;
        }
        cardCounter.textContent = String(actualCounter);
    });

    accButton.addEventListener("click", () => {
        let actualCounter = Number(cardAcc.textContent);
        if (actualCounter < 9) {
            actualCounter++;

        } else {
            actualCounter = 1;

            MAIN.style.animation = "NegativePulse 2s ease-out forwards";
            setTimeout(() => {
                MAIN.style.animation = "none";
            }, 2000);
        }
        cardAcc.textContent = String(actualCounter); 
    });

    const sumCounters = /**@type {NodeListOf<HTMLSpanElement>}*/(document.querySelectorAll(".victim > span"));
    const sumAdds_2 = /**@type {NodeListOf<HTMLButtonElement>}*/(document.querySelectorAll(".victim > button.add2"));
    const sumAdds_4 = /**@type {NodeListOf<HTMLButtonElement>}*/(document.querySelectorAll(".victim > button.add4"));
    const sumAdds_6 = /**@type {NodeListOf<HTMLButtonElement>}*/(document.querySelectorAll(".victim > button.add6"));
    const sumAdds_10 = /**@type {NodeListOf<HTMLButtonElement>}*/(document.querySelectorAll(".victim > button.add10"));
    const sumResets = /**@type {NodeListOf<HTMLButtonElement>}*/(document.querySelectorAll(".victim > button.add_reset"));
    
    const btnResetAll = /**@type {HTMLButtonElement}*/(document.querySelector("#sums > button#reset_all"));
    const resetAllFX = /**@type {HTMLDivElement}*/(document.querySelector(".basic_crimson"));

    btnResetAll.addEventListener("click", () => {
        sumCounters.forEach(counter => {
            counter.textContent = "0";

            resetAllFX.style.animation = "Pulse 1s ease-out forwards";
            setTimeout(() => {
                resetAllFX.style.animation = "none";
            }, 1000);

        })
    })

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
});