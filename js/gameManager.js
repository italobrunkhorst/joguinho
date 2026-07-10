export const GameState = {
    LOADING: "loading",
    MENU: "menu",
    PLAYING: "playing",
    PAUSE: "pause",
    GAMEOVER: "gameover",
    RANKING: "ranking",
    SHOP: "shop"
};

let currentState = GameState.LOADING;

export function setState(state) {
    currentState = state;
    atualizarTelas();
}

export function getState() {
    return currentState;
}

function atualizarTelas() {

    document.getElementById("loading-screen").style.display = "none";
    document.getElementById("menu").style.display = "none";
    document.getElementById("game").style.display = "none";
    document.getElementById("game-over").style.display = "none";

    switch(currentState){

        case GameState.LOADING:
            document.getElementById("loading-screen").style.display = "flex";
            break;

        case GameState.MENU:
            document.getElementById("menu").style.display = "flex";
            break;

        case GameState.PLAYING:
            document.getElementById("game").style.display = "block";
            break;
        case GameState.GAMEOVER:
            document.getElementById("game-over").style.display = "flex";
            break;

    }

}