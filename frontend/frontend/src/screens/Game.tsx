import {useSocket} from "../hooks/useSocket.ts";
import {useEffect} from "react";
import { Chess } from 'chess.js'
import { useState } from "react";

export const Game = () => {
    const socket = useSocket();
    const [chess,setChess] = useState(new Chess());
    const [board,setBoard] = useState(chess.board());
    if (!socket) {
        return <div>Connecting...</div>
    }
    useEffect(() => {
        if (!socket) {
            return;
        } else {
            socket.onmessage = (event) => {
                const message = JSON.parse(event.data);
                console.log(message);
                switch (message.type) {
                    case "INIT_GAME":
                        setChess(new Chess());
                        setBoard(chess.board());
                        console.log("Game initialized");
                        break;
                    case "MOVE":
                        const move = message.payload;
                        chess.moves(move);
                        console.log("Move received:", message.payload);
                        setBoard(chess.board());
                        break;
                    case "GAME_OVER":
                        console.log("Game over:", message.payload);
                        break;
                    default:
                        console.log("Unknown message type:", message.type);
                        break;
                }
            }
        }
    }, [socket])
    return (
        <div className="flex justify-center pt-4">
            <div className="grid grid-cols-1 gap-5 p-4  md:grid-cols-2">
                <div>
                    <img src="/board.jpg" alt="chess board"/>
                </div>
                <div>
                    <div className="flex justify-center text-white">
                        Play Chess Online!

                    </div>
                    <div className="flex justify-center">
                        <button onClick={() => {
                            if (socket) {
                                socket.send(JSON.stringify({
                                    type: "INIT_GAME",
                                    payload: {
                                        color: "white"
                                    }
                                }))
                            }
                        }} className="text-white px-8 py-4 text-2xl  rounded-md bg-green-500 hover:bg-green-600">
                            Play
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}