// src\core\forecast\types.ts
export interface ForecastFrame {

    id: string;

    day: number;

    leadHour: number;

    runTime: Date;

    validDate: Date;

    title: string;

    subtitle: string;

    tileUrl: string;
}