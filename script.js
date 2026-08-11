//@ts-check

document.addEventListener("DOMContentLoaded", () => {
    const cardCounter = /**@type {HTMLSpanElement}*/(document.getElementById("counter"));
    const counterButton = /**@type {HTMLButtonElement}*/(document.querySelector("#card_counter > .add"));

    const cardAcc = /**@type {HTMLSpanElement}*/(document.getElementById("acceleration"));
    const accButton = /**@type {HTMLButtonElement}*/(document.querySelector("#card_acceleration > .add"));

    counterButton.addEventListener("click", () => {
        let actualCounter = Number(cardCounter.textContent);
        actualCounter++;
        cardCounter.textContent = String(actualCounter);
    });

    accButton.addEventListener("click", () => {
        let actualCounter = Number(cardAcc.textContent);
        (actualCounter != 9) ? actualCounter++ : actualCounter = 1;
        cardAcc.textContent = String(actualCounter); 
    });
});