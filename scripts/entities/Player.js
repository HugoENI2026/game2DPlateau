import { GAME_HEIGHT, GAME_WIDTH } from "../core/constants.js";

export class Player {

    constructor() {
        this.width = 64;
        this.height = 64;

        this.x = (GAME_WIDTH - this.width) / 2;
        this.y = (GAME_HEIGHT - this.height) / 2;

        this.speed = 1;

        //pour les futurs upgrades
        this.speedMultiplier = 600;
    }

    update(deltaTime, keys) {
        let deltaX = 0, deltaY = 0;

        if (keys['z'] || keys['arrowup']) {
            deltaY -= 1;
        }
        if (keys['s'] || keys['arrowdown']) {
            deltaY += 1;
        }
        if (keys['q'] || keys['arrowleft']) {
            deltaX -= 1;
        }
        if (keys['d'] || keys['arrowright']) {
            deltaX += 1;
        }

        //pour équilibrer la vitesse diagonale
        if (deltaX || deltaY) {
            const diag = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
            deltaX /= diag;
            deltaY /= diag;

            this.x += deltaX * this.speed * this.speedMultiplier * deltaTime;
            this.y += deltaY * this.speed * this.speedMultiplier * deltaTime;
        }

        //creer les "bords" de la carte
        this.x = Math.max(0, Math.min(GAME_WIDTH - this.width, this.x));
        this.y = Math.max(0, Math.min(GAME_HEIGHT - this.height, this.y));

    }



}