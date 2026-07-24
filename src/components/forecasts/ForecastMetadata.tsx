import { useForecastStore } from "../../core/state/forecastStore";

export default function ForecastMetadata() {

    const frame =
        useForecastStore(
            s => s.frames[s.currentIndex],
        );

    return (

        <div className="grid grid-cols-4 gap-6 border-b bg-white px-4 py-3 text-sm">

            <div>

                <div className="text-slate-500">

                    Lead Time

                </div>

                <div>

                    {frame.leadHour} hr

                </div>

            </div>

            <div>

                <div className="text-slate-500">

                    Run

                </div>

                <div>

                    {frame.runTime.toUTCString()}

                </div>

            </div>

            <div>

                <div className="text-slate-500">

                    Valid

                </div>

                <div>

                    {frame.validDate.toDateString()}

                </div>

            </div>

            <div>

                <div className="text-slate-500">

                    Variable

                </div>

                <div>

                    24-hour Rainfall

                </div>

            </div>

        </div>

    );

}