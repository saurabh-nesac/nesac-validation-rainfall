import { useForecastStore } from "../../core/state/forecastStore";

import ForecastDayChip from "./ForecastDayChip";

export default function ForecastTimeline() {

    const frames =
        useForecastStore(s => s.frames);

    return (

        <div className="flex gap-2 overflow-x-auto border-t border-b bg-slate-50 px-3 py-2">

            {frames.map((frame, index) => (

                <ForecastDayChip

                    key={frame.id}

                    index={index}

                />

            ))}

        </div>

    );

}