// src/core/forecast/builder.ts

import type {
    WrfFrame,
    BfsFrame,
} from "./types";


export function buildWrfFrames(
    runTime: Date,
    days = 3,
): WrfFrame[] {

    return Array.from(
        { length: days },
        (_, index) => {

            const day = index + 1;

            const accumulationStartHour =
                index * 24;

            const accumulationEndHour =
                day * 24;

            const validTime =
                new Date(
                    runTime.getTime()
                    +
                    accumulationEndHour
                    * 60
                    * 60
                    * 1000,
                );


            return {

                id: `wrf-day-${day}`,

                source: "wrf",

                day,

                runTime,

                validTime,

                leadHour:
                    accumulationEndHour,

                accumulationHours: 24,

                accumulationStartHour,

                accumulationEndHour,

                title:
                    `WRF DAY ${day}`,

                rainfallTileUrl:
                    `/rainfall/wrf/daily/day${day}/{z}/{x}/{y}.png`,

            };

        },
    );

}


export function buildBfsFrames(
    runTime: Date,
    days = 3,
): BfsFrame[] {

    return Array.from(
        { length: days },
        (_, index) => {

            const day = index + 1;

            const leadHour =
                day * 24;

            const validTime =
                new Date(
                    runTime.getTime()
                    +
                    leadHour
                    * 60
                    * 60
                    * 1000,
                );


            return {

                id: `bfs-day-${day}`,

                source: "bharatfs",

                day,

                runTime,

                validTime,

                leadHour,

                accumulationHours: 24,

                title:
                    `BFS DAY ${day}`,

                imageUrl:
                    `/bharatfs/day${day}.png`,

                coordinates: [

                    [89.2060647, 28.0116134],

                    [96.1765961, 28.0116134],

                    [96.1765961, 24.0275391],

                    [89.2060647, 24.0275391],

                ],

            };

        },
    );

}