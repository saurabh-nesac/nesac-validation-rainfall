// src/components/forecasts/ForecastTimeline.tsx

import { useForecastStore } from "../../core/state/forecastStore";

import ForecastDayChip from "./ForecastDayChip";


export default function ForecastTimeline() {

    const wrfFrames =
        useForecastStore(
            s => s.wrfFrames,
        );

    return (

        <div
            className="
                flex
                gap-2
                overflow-x-auto
                border-y
                bg-slate-50
                px-3
                py-2
            "
        >

            {wrfFrames.map((frame) => (

                <ForecastDayChip
                    key={frame.id}
                    validTime={frame.validTime}
                />

            ))}

        </div>

    );

}