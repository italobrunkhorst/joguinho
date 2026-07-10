import { GameState, setState } from "./gameManager.js";
export function iniciarLoading() {

    const loadingScreen = document.getElementById("loading-screen");
    const loadingProgress = document.getElementById("loading-progress");
    const loadingText = document.getElementById("loading-text");
    const menu = document.getElementById("menu");

    let progresso = 0;

    const intervalo = setInterval(() => {

        progresso++;

        loadingProgress.style.width = progresso + "%";
        loadingText.textContent = progresso + "%";

        if (progresso >= 100) {

            clearInterval(intervalo);

            setState(GameState.MENU);
        }

    }, 25);

}