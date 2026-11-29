import { GAME_WIDTH, GAME_HEIGHT } from './constants.js';
import { RenderSystem } from '../core/render/RenderSystem.js';
import { Player } from '../entities/Player.js';

export class Game {
    constructor() {
        this.canvas = document.getElementById("gameCanvas");
        this.ctx = this.canvas.getContext("2d");
        this.renderSystem = new RenderSystem(this.canvas);
        this.player = new Player();

        this.init();
    }

    init() {
        this.resizeCanvas();
        window.addEventListener("resize", () => this.resizeCanvas())

        //lancer la boucle de jeu
        requestAnimationFrame(() => this.gameLoop());
    }


    resizeCanvas() {

        const dimension = 16 / 9;
        let w, h;
        const margin = 50;

        const availableWidth = window.innerWidth - margin * 2
        const availableHeight = window.innerHeight - margin * 2

        if (availableWidth / availableHeight > dimension) {
            h = availableWidth;
            w = h * dimension;
        } else {
            w = availableWidth;
            h = w / dimension;
        }

        this.canvas.width = GAME_WIDTH;
        this.canvas.height = GAME_HEIGHT;

        this.canvas.style.width = `${w}px`;
        this.canvas.style.height = `${h}px`;
        this.canvas.style.margin = `${margin}px`;

    }
    gameLoop() {
        this.RenderSystem.render(this.player);
        requestAnimationFrame(() => this.gameLoop());
    }




}