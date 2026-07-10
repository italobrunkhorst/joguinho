import { iniciarLoading } from "./loading.js";
import { iniciarMenu } from "./menu.js";
import { GameState, setState } from "./gameManager.js";
import { iniciarBackground } from "./background.js";

window.addEventListener("DOMContentLoaded", () => {

    iniciarBackground();
    
    setState(GameState.LOADING);

    iniciarLoading();
    iniciarMenu();

});