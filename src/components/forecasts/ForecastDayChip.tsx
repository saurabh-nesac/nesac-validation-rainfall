// src/components/forecasts/ForecastDayChip.tsx

import clsx from "clsx";

import { useForecastStore } from "../../core/state/forecastStore";


interface Props {

    validTime: Date;

}


export default function ForecastDayChip({
    validTime,
}: Props) {

    const selectedValidTime =
        useForecastStore(
            s => s.selectedValidTime,
        );

    const setSelectedValidTime =
        useForecastStore(
            s => s.setSelectedValidTime,
        );


    const wrfFrames =
        useForecastStore(
            s => s.wrfFrames,
        );


    /*
     * Determine which validation day this is.
     */
    const index =
        wrfFrames.findIndex(
            frame =>
                frame.validTime.getTime()
                === validTime.getTime(),
        );


    const selected =
        selectedValidTime.getTime()
        === validTime.getTime();


    return (

        <button

            type="button"

            onClick={() =>
                setSelectedValidTime(
                    validTime,
                )
            }

            className={clsx(

                `
                min-w-20
                rounded-md
                border
                px-4
                py-1.5
                text-sm
                font-medium
                transition
                `,

                selected

                    ? `
                      border-blue-600
                      bg-blue-600
                      text-white
                      `

                    : `
                      border-slate-300
                      bg-white
                      text-slate-700
                      hover:bg-slate-100
                      `,

            )}

        >

            DAY {index + 1}

        </button>

    );

}