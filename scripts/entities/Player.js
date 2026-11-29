import { GAME_HEIGHT, GAME_WIDTH } from "../core/constants.js";

export class Player {

    constructor() {
        this.x = GAME_WIDTH / 2;
        this.y = GAME_HEIGHT / 2;
        this.width = 64;
        this.height = 64;
    }

    update(keys) {


        if (keys['z'] || keys['arrowup']) {
            this.y--
        }
        if (keys['s'] || keys['arrowdown']) {
            this.y++
        }
        if (keys['q'] || keys['arrowleft']) {
            this.x--
        }
        if (keys['d'] || keys['arrowright']) {
            this.x++
        }

    }



}