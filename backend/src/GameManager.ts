import {WebSocket} from "ws";
import {Game} from "./Game";
import {INIT_GAME} from "./messages";
import {MOVE} from "./messages";
class GameManager {
    public static instance: GameManager;
    public games: Game[];
    private pendingUser: WebSocket | null = null;
    private users: WebSocket[];

    public getInstance() {
        if (!GameManager.instance) {
            GameManager.instance = new GameManager()
        }
        return GameManager.instance
    }

    constructor() {
        this.games = [];
        this.pendingUser = null;
        this.users = [];
    }

    addUser(socket: WebSocket) {
        this.users.push(socket);
        this.addHandler(socket);
    }

    removeUser(socket: WebSocket) {
        this.users.splice(this.users.indexOf(socket), 1);
    }

    private addHandler(socket: WebSocket) {
        socket.on("message", (data) => {
            const message = JSON.parse(data.toString());
            if (message.type === INIT_GAME) {
                if (this.pendingUser) {
                    const game = new Game(this.pendingUser, socket);
                    this.games.push(game);
                    this.pendingUser = null;
                } else {
                    this.pendingUser = socket;
                }
            }
            if (message.type === MOVE) {
                const game = this.games.find(game => game.player1 === socket || game.player2 === socket);
                if (game) {
                    console.log("Move received:", message.payload);
                    game.makeMove(socket, message.payload);
                }
            }
        })
    }
}

export const gameManager = new GameManager()