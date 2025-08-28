import {useNavigate} from "react-router-dom";


export const Landing = () => {
    const navigate = useNavigate();
    return (

        <div className="flex justify-center pt-4">
            <div className="grid grid-cols-1 gap-5 p-4  md:grid-cols-2">
                <div>
                    <img src="/public/board.jpg" alt="chess board"/>
                </div>
                <div className=" pt-16">
                    <div className=" flex justify-center">
                        <h1 className="text-3xl font-bold text-white">Play Chess Online!</h1>
                    </div>
                    <div className="mt-4 flex justify-center">
                        <button onClick={() => {
                            navigate("/game")
                        }} className="text-white px-8 py-4 text-2xl  rounded-md bg-green-500 hover:bg-green-600">
                            Play Game
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}