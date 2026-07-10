import { GameState, setState } from "./gameManager.js";
import { iniciarJogo } from "./game.js";

export function iniciarMenu() {

    const playBtn = document.getElementById("playBtn");

    playBtn.addEventListener("click", () => {

        setState(GameState.PLAYING);
        iniciarJogo();

    });

    const restartBtn = document.getElementById("restartBtn");

    restartBtn.addEventListener("click", () => {

        location.reload();

    });
}
