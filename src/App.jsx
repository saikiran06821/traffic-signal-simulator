import { useState } from "react";
import TrafficLight from "./Components/TrafficLight";
import Controls from "./Components/Controls";
import "./App.css";

function App() {

    const [paused, setPaused] = useState(false);
    const [emergency, setEmergency] = useState(false);

    const [redTime, setRedTime] = useState(5);
    const [greenTime, setGreenTime] = useState(5);
    const [yellowTime, setYellowTime] = useState(2);

    const [started, setStarted] = useState(false);

    const startSignal = () => {

        if (redTime <= 0 || greenTime <= 0 || yellowTime <= 0) {

            alert("Please enter valid timings.");

            return;

        }

        setStarted(true);

        setPaused(false);

        setEmergency(false);

    };

    return (

        <div className="container">

            <h1 className="title">
                🚦  Traffic Signal
            </h1>

            <div className="settings">

                <h2>Enter Signal Timings</h2>

                <input
                    type="number"
                    placeholder="Red Time"
                    value={redTime}
                    onChange={(e) => setRedTime(Number(e.target.value))}
                />

                <input
                    type="number"
                    placeholder="Green Time"
                    value={greenTime}
                    onChange={(e) => setGreenTime(Number(e.target.value))}
                />

                <input
                    type="number"
                    placeholder="Yellow Time"
                    value={yellowTime}
                    onChange={(e) => setYellowTime(Number(e.target.value))}
                />

                <button onClick={startSignal}>
                    Start Signal
                </button>

            </div>

            {

                started &&

                <>

                    <TrafficLight

                        paused={paused}

                        emergency={emergency}

                        redTime={redTime}

                        greenTime={greenTime}

                        yellowTime={yellowTime}

                    />

                    <Controls

                        paused={paused}

                        setPaused={setPaused}

                        emergency={emergency}

                        setEmergency={setEmergency}

                    />

                </>

            }

        </div>

    );

}

export default App;