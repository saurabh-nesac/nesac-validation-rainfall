// src\components\forecasts\ForecastToolbar.tsx
import ForecastTimeline from "./ForecastTimeline";
// import ForecastMetadata from "./ForecastMetadata";
// import PlaybackControls from "./PlaybackControls";

import { useForecastStore } from "../../core/state/forecastStore";

export default function ForecastToolbar() {

    const frame = useForecastStore(
        s => s.frames[s.currentIndex],
    );

    const runDate = useForecastStore(
        s => s.runDate,
    );

    const playing = useForecastStore(
        s => s.playing,
    );

    const previous = useForecastStore(
        s => s.previous,
    );

    const next = useForecastStore(
        s => s.next,
    );

    const toggle = useForecastStore(
        s => s.togglePlayback,
    );

    return (

        <div className="border-b bg-white">

            {/* Header */}

            <div className="flex items-center justify-between px-4 pt-3">

                <div>

                    <h2 className="font-semibold text-lg">

                        IMD BFS Rainfall Forecast

                    </h2>

                    <p className="text-sm text-slate-500">

                        Run: {runDate.toUTCString()}

                    </p>

                </div>

            </div>

            <ForecastTimeline />

            {/* Status */}

            <div className="flex items-center justify-between px-4 py-2 text-sm">

                <div className="flex gap-5">

                    <span>

                        <strong>{frame.leadHour} hr</strong>

                    </span>

                    <span>

                        Valid {frame.validDate.toDateString()}

                    </span>

                    <span>

                        24-hour Rainfall

                    </span>

                </div>

                <div className="flex items-center gap-2">

                    <button onClick={previous}>

                        ◀

                    </button>

                    <button onClick={next}>

                        ▶

                    </button>

                    <button onClick={toggle}>

                        {playing ? "Pause" : "Play"}

                    </button>

                </div>

            </div>

        </div>

    );

}