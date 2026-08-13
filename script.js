//@ts-check

import { sumsListeners } from "./sumsListeners.js";

document.addEventListener("DOMContentLoaded", function() {
    const MAIN = /**@type {HTMLDivElement}*/(document.querySelector("#main"));

    const sumsList = /**@type {HTMLUListElement}*/(document.querySelector("ul#sums"));
    let sumCounters = /**@type {NodeListOf<HTMLSpanElement>}*/(document.querySelectorAll(":not(*)"));
    let sumAdds_2 = /**@type {NodeListOf<HTMLButtonElement>}*/(document.querySelectorAll(":not(*)"));
    let sumAdds_4 = /**@type {NodeListOf<HTMLButtonElement>}*/(document.querySelectorAll(":not(*)"));
    let sumAdds_6 = /**@type {NodeListOf<HTMLButtonElement>}*/(document.querySelectorAll(":not(*)"));
    let sumAdds_10 = /**@type {NodeListOf<HTMLButtonElement>}*/(document.querySelectorAll(":not(*)"));
    let sumResets = /**@type {NodeListOf<HTMLButtonElement>}*/(document.querySelectorAll(":not(*)"));

    const actualRound = /**@type {HTMLSpanElement}*/(document.querySelector("span#actual_round"));
    const actualPlaySpan = /**@type {HTMLSpanElement}*/(document.querySelector("span#actual_play"));
    let actualPlay = Number(actualPlaySpan.textContent[15]);

    const playersInput = /**@type {HTMLInputElement}*/(document.querySelector("#players > input"));
    const playersBtn = /**@type {HTMLButtonElement}*/(document.querySelector("#players > button"));
    /**@type {number}*/
    let players = 0;

    /**
     * @param {KeyboardEvent | PointerEvent} e
     */
    const playersListener = (e) => {
        if (e instanceof KeyboardEvent)
            if (e.key !== "Enter") return;

        if (playersInput.value !== "") {
            players = Number(playersInput.value);
            actualPlaySpan.textContent = `Jugada actual: ${actualPlay} / ${players}`;

            const oldItems = document.querySelectorAll("ul#sums > .victim");

            oldItems.forEach((item) => {
                sumsList.removeChild(item);
            })

            for (let i = 0; i < players; i++) {
                const item = `
                <li class="victim">
                    <h3>Jugador ${players - i}</h3>
                    <span>7</span>
                    <button class="add2">+2</button>
                    <button class="add4">+4</button>
                    <button class="add6">+6</button>
                    <button class="add10">+10</button>
                    <button class="add_reset">Reset</button>
                </li>
                `;

                sumsList.insertAdjacentHTML("afterbegin", item);
            }

            sumCounters = document.querySelectorAll(".victim > span");
            sumAdds_2 = document.querySelectorAll(".victim > button.add2");
            sumAdds_4 = document.querySelectorAll(".victim > button.add4");
            sumAdds_6 = document.querySelectorAll(".victim > button.add6");
            sumAdds_10 = document.querySelectorAll(".victim > button.add10");
            sumResets = document.querySelectorAll(".victim > button.add_reset");

            sumsListeners(sumCounters, sumAdds_2, sumAdds_4, sumAdds_6, sumAdds_10, sumResets);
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

    const btnResetAll = /**@type {HTMLButtonElement}*/(document.querySelector("ul#sums > button#reset_all"));
    const resetAllFX = /**@type {HTMLDivElement}*/(document.querySelector(".basic_crimson"));

    btnResetAll.addEventListener("click", () => {
        resetAllFX.style.animation = "Pulse 1s ease-out forwards";
        setTimeout(() => {
            resetAllFX.style.animation = "none";
        }, 1000);
        
        sumCounters.forEach(counter => {
            counter.textContent = "7";
        });
    });
});