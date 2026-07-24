// src/core/forecast/types.ts

export interface BaseForecastFrame {

    id: string;

    day: number;

    runTime: Date;

    validTime: Date;

    leadHour: number;

    accumulationHours: number;

    title: string;

}


export interface WrfFrame
    extends BaseForecastFrame {

    source: "wrf";

    accumulationStartHour: number;

    accumulationEndHour: number;

    rainfallTileUrl: string;

}


export interface BfsFrame
    extends BaseForecastFrame {

    source: "bharatfs";

    imageUrl: string;

    coordinates: [
        [number, number],
        [number, number],
        [number, number],
        [number, number],
    ];

}


export type ForecastFrame =
    WrfFrame | BfsFrame;