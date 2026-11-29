import { GAME_WIDTH, GAME_HEIGHT } from './constants.js';
import { RenderSystem } from '../render/RenderSystem.js';
import { Player } from '../entities/Player.js';
import { ImageManager } from '../managers/ImageManager.js'

export class Game {


    constructor() {
        this.canvas = document.getElementById("gameCanvas");
        this.ctx = this.canvas.getContext("2d");

        this.imageManager = new ImageManager();
        this.imageManager.loadAll();

        this.renderSystem = new RenderSystem(this.canvas, this.imageManager);
        this.player = new Player();
        this.keys = {};
        this.lastTime;

        this.init();
    }


    init() {
        this.resizeCanvas();
        window.addEventListener("resize", () => this.resizeCanvas());
        this.setupInput();

        //initialise le temps au lancement
        this.lastTime = performance.now();

        //lancer la boucle de jeu
        requestAnimationFrame(() => this.gameLoop());
    }


    gameLoop(timestamp) {
        const deltaTime = Math.min((timestamp - this.lastTime) / 1000, 0.1);
        //console.log(deltaTime)
        this.lastTime = timestamp;
        this.update(deltaTime);
        this.renderSystem.render(this.player);
        requestAnimationFrame((t) => this.gameLoop(t));

    }


    update(deltaTime) {
        this.player.update(deltaTime, this.keys);
    }



    resizeCanvas() {

        const dimension = 16 / 9;
        let w, h;
        const margin = 50;

        const availableWidth = window.innerWidth - margin * 2
        const availableHeight = window.innerHeight - margin * 2

        if (availableWidth / availableHeight > dimension) {
            h = availableHeight;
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

    setupInput() {
        window.addEventListener('keydown', (e) => {
            this.keys[e.key.toLowerCase()] = true;

        });
        window.addEventListener('keyup', (e) => {
            this.keys[e.key.toLowerCase()] = false;

        });

        //permet d'éviter de bloquer le joueur sur une action en perdant le focus du canvas
        window.addEventListener('blur', () => {
            this.keys = {};
        })
        window.addEventListener('contextmenu', () => {
            this.keys = {};
        })
    }





}