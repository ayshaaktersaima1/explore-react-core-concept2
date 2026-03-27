import { useState } from "react"

export default function Batsman() {

    const [run, setRun] = useState(0);
    const [sixes, setSixes] = useState(0);
    function handleSingle() {
        const newRun = run + 1;
        setRun(newRun);
    }

    function handleFour() {
        const newRun = run + 4;
        setRun(newRun)
    }
    function handleSixes() {
        const sixesCount = sixes + 1;
        setSixes(sixesCount)
        const newRun = run + 6;
        setRun(newRun)
    }
    return (
        <>
            <div>
                <h2>Player: Bangle batsman</h2>
                {
                    run > 15 && <p>Your score 15</p>
                }
                <h4>Sixes : {sixes}</h4>
                <h1>Score:{run} </h1>
                <button onClick={handleSingle}>Singles</button>
                <button onClick={handleFour}>Four</button>
                <button onClick={handleSixes}>Six</button>
            </div>
        </>
    )
}