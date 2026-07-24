// src/core/state/forecastStore.ts

import { create } from "zustand";

import {
    buildWrfFrames,
    buildBfsFrames,
} from "../forecast/builder";

import type {
    WrfFrame,
    BfsFrame,
} from "../forecast/types";


interface ForecastStore {

    wrfFrames: WrfFrame[];

    bfsFrames: BfsFrame[];

    selectedValidTime: Date;

    setSelectedValidTime(
        time: Date,
    ): void;

}


const wrfRunTime =
    new Date(
        "2026-07-23T00:00:00Z",
    );


const bfsRunTime =
    new Date(
        "2026-07-23T00:00:00Z",
    );


const wrfFrames =
    buildWrfFrames(
        wrfRunTime,
    );


const bfsFrames =
    buildBfsFrames(
        bfsRunTime,
    );


if (wrfFrames.length === 0) {
    throw new Error(
        "WRF forecast contains no frames.",
    );
}


export const useForecastStore =
    create<ForecastStore>(
        (set) => ({

            wrfFrames,

            bfsFrames,

            /*
             * DAY1 is the initial validation period.
             */
            selectedValidTime:
                wrfFrames[0].validTime,


            setSelectedValidTime:
                (time) => {

                    set({
                        selectedValidTime:
                            time,
                    });

                },

        }),
    );