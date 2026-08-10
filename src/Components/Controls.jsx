function Controls({

    paused,
    setPaused,
    emergency,
    setEmergency

}) {

    const handlePause = () => {

        setPaused(true);

    };

    const handleResume = () => {

        setPaused(false);

        setEmergency(false);

    };

    const handleEmergency = () => {

        setEmergency(true);

        setPaused(true);

    };

    return (

        <div className="controls">

            <button onClick={handlePause}>

                ⏸ Pause Signal

            </button>

            <button onClick={handleResume}>

                ▶ Resume Signal

            </button>

            <button onClick={handleEmergency}>

                🚨 Emergency Mode

            </button>

            <br /><br />

            <h3>

                {

                    emergency ?

                    "🚨 Emergency Mode Active"

                    :

                    paused ?

                    "⏸ Signal Paused"

                    :

                    "✅ Signal Running"

                }

            </h3>

        </div>

    );

}

export default Controls;