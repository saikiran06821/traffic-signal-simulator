import { useEffect, useState } from "react";

function TrafficLight({
    paused,
    emergency,
    redTime,
    greenTime,
    yellowTime
}) {

    const [signal, setSignal] = useState("red");
    const [count, setCount] = useState(redTime);
    const [time, setTime] = useState("");

    // Digital Clock
    useEffect(() => {

        const clock = setInterval(() => {

            const now = new Date();
            setTime(now.toLocaleTimeString());

        }, 1000);

        return () => clearInterval(clock);

    }, []);

    // Reset when timings change
    useEffect(() => {

        setSignal("red");
        setCount(redTime);

    }, [redTime, greenTime, yellowTime]);

    // Traffic Signal Timer
    useEffect(() => {

        if (emergency) {

            setSignal("red");
            setCount(0);
            return;

        }

        if (paused) return;

        const timer = setInterval(() => {

            setCount((previous) => {

                if (previous > 1) {

                    return previous - 1;

                }

                if (signal === "red") {

                    setSignal("green");
                    return greenTime;

                }

                if (signal === "green") {

                    setSignal("yellow");
                    return yellowTime;

                }

                if (signal === "yellow") {

                    setSignal("red");
                    return redTime;

                }

                return previous;

            });

        }, 1000);

        return () => clearInterval(timer);

    }, [
        signal,
        paused,
        emergency,
        redTime,
        greenTime,
        yellowTime
    ]);

    return (

        <div className="dashboard">

            <div className="traffic-area">

                <div className="signal">

                    <div
                        className={`light ${signal === "red" ? "red" : ""}`}
                    ></div>

                    <div
                        className={`light ${signal === "yellow" ? "yellow" : ""}`}
                    ></div>

                    <div
                        className={`light ${signal === "green" ? "green" : ""}`}
                    ></div>

                </div>

                <div className="pole"></div>

                <div className="road"></div>

            </div>

            <div className="status-card">

                <h2>Traffic Signal Status</h2>

                <h1>{signal.toUpperCase()}</h1>

                <h2>Remaining Time</h2>

                <h1>{count} sec</h1>

                <h2>Current Time</h2>

                <div className="clock">

                    {time}

                </div>

            </div>

        </div>

    );

}

export default TrafficLight;