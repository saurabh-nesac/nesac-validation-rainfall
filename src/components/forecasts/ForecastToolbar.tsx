// src/components/forecasts/ForecastToolbar.tsx

import ForecastTimeline from "./ForecastTimeline";

import {
    useForecastStore,
} from "../../core/state/forecastStore";


export default function ForecastToolbar() {

    /*
     * Shared validation time
     */
    const selectedValidTime =
        useForecastStore(
            s => s.selectedValidTime,
        );

    const setSelectedValidTime =
        useForecastStore(
            s => s.setSelectedValidTime,
        );


    /*
     * Each component independently reads
     * the data it needs from Zustand.
     */
    const wrfFrames =
        useForecastStore(
            s => s.wrfFrames,
        );

    const bfsFrames =
        useForecastStore(
            s => s.bfsFrames,
        );


    /*
     * Resolve the selected WRF frame.
     */
    const selectedTimestamp =
        selectedValidTime.getTime();


    const wrfFrame =
        wrfFrames.find(
            frame =>
                frame.validTime.getTime()
                === selectedTimestamp,
        );


    const bfsFrame =
        bfsFrames.find(
            frame =>
                frame.validTime.getTime()
                === selectedTimestamp,
        );


    /*
     * Validation periods are currently defined
     * by the three daily WRF products.
     */
    const currentIndex =
        wrfFrames.findIndex(
            frame =>
                frame.validTime.getTime()
                === selectedTimestamp,
        );


    function previous() {

        if (currentIndex <= 0) {
            return;
        }

        setSelectedValidTime(
            wrfFrames[
                currentIndex - 1
            ].validTime,
        );

    }


    function next() {

        if (
            currentIndex < 0
            || currentIndex >=
                wrfFrames.length - 1
        ) {
            return;
        }

        setSelectedValidTime(
            wrfFrames[
                currentIndex + 1
            ].validTime,
        );

    }


    /*
     * We should always have a WRF frame because
     * WRF currently defines the validation periods.
     */
    if (!wrfFrame) {

        return (

            <div className="border-b bg-white px-4 py-3">

                <span className="text-sm text-red-600">
                    No forecast available for selected time.
                </span>

            </div>

        );

    }


    return (

        <div className="border-b bg-white">

            {/* Compact header */}

            <div
                className="
                    flex
                    items-center
                    justify-between
                    px-4
                    pt-2
                "
            >

                <div>

                    <h2 className="text-base font-semibold">

                        Rainfall Forecast Validation

                    </h2>

                </div>


                <div
                    className="
                        text-xs
                        text-slate-500
                    "
                >

                    WRF Run:{" "}

                    {
                        wrfFrame
                            .runTime
                            .toUTCString()
                    }

                </div>

            </div>


            {/* Timeline */}

            <ForecastTimeline />


            {/* Compact status + navigation */}

            <div
                className="
                    flex
                    items-center
                    justify-between
                    px-4
                    pb-2
                    text-sm
                "
            >

                <div
                    className="
                        flex
                        items-center
                        gap-4
                    "
                >

                    <span className="font-semibold">

                        DAY {currentIndex + 1}

                    </span>


                    <span>

                        Valid{" "}

                        {
                            wrfFrame
                                .validTime
                                .toDateString()
                        }

                    </span>


                    <span>

                        {
                            wrfFrame
                                .accumulationHours
                        }-hour Rainfall

                    </span>


                    <span
                        className={
                            bfsFrame
                                ? "text-green-600"
                                : "text-slate-400"
                        }
                    >

                        BFS{" "}

                        {
                            bfsFrame
                                ? "available"
                                : "unavailable"
                        }

                    </span>

                </div>


                <div
                    className="
                        flex
                        items-center
                        gap-3
                    "
                >

                    <button

                        onClick={previous}

                        disabled={
                            currentIndex <= 0
                        }

                        className="
                            disabled:opacity-30
                        "
                    >

                        ◀

                    </button>


                    <span
                        className="
                            text-xs
                            text-slate-500
                        "
                    >

                        {currentIndex + 1}
                        /
                        {wrfFrames.length}

                    </span>


                    <button

                        onClick={next}

                        disabled={
                            currentIndex >=
                            wrfFrames.length - 1
                        }

                        className="
                            disabled:opacity-30
                        "
                    >

                        ▶

                    </button>

                </div>

            </div>

        </div>

    );

}