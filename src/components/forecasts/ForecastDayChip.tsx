// src\components\forecasts\ForecastDayChip.tsx
import clsx from "clsx";

import { useForecastStore } from "../../core/state/forecastStore";

interface Props {

    index: number;

}

export default function ForecastDayChip({

    index,

}: Props) {

    const frame =
        useForecastStore(
            s => s.frames[index],
        );

    const current =
        useForecastStore(
            s => s.currentIndex,
        );

    const select =
        useForecastStore(
            s => s.select,
        );

    return (

        <button

            onClick={() => select(index)}

            className={clsx(

                "rounded-md border px-4 py-2 text-sm",

                current === index

                    ? "bg-blue-600 text-white"

                    : "bg-white"

            )}

        >

            DAY {frame.day}

        </button>

    );

}