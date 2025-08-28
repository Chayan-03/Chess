import './App.css'
import {BrowserRouter, Routes, Route} from "react-router-dom";
import {Landing} from "./screens/Landing.tsx";
import {Game} from "./screens/Game.tsx";


function App() {
    return (
        <div className="h-screen bg-zinc-800">
        <BrowserRouter>
            <Routes>
                <Route path="/" element = {<Landing/>} />
                <Route path = "/game" element = {<Game/>} />
            </Routes>
        </BrowserRouter>
        </div>
    )
}

export default App
