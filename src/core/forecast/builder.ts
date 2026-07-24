// src\core\forecast\builder.ts
// src\core\forecast\builder.ts
import type { ForecastFrame } from "./types";

export function buildForecastFrames(
    runDate: Date,
    days = 10,
): ForecastFrame[] {

    return Array.from(
        { length: days },
        (_, index) => {

            const day = index + 1;

            const lead = day * 24;

            const valid = new Date(runDate);

            valid.setUTCDate(valid.getUTCDate() + day);

            return {

                id: `day-${day}`,

                day,

                leadHour: lead,

                runTime: runDate,

                validDate: valid,

                title: `DAY ${day}`,

                subtitle:
                    `IMD BFS Rainfall Forecast (${lead} hr)`,

                tileUrl:
                    `/tiles/day${day}/{z}/{x}/{y}.png`,
            };

        },
    );

}