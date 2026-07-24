import { create } from "zustand";

import type { ForecastFrame } from "../forecast/types";

import { buildForecastFrames } from "../forecast/builder";

const runDate =
    new Date("2026-07-23T00:00:00Z");

interface ForecastStore {

    runDate: Date;

    frames: ForecastFrame[];

    currentIndex: number;

    playing: boolean;

    next(): void;

    previous(): void;

    select(index: number): void;

    togglePlayback(): void;

}

export const useForecastStore =
create<ForecastStore>((set) => ({

    runDate,

    frames:
        buildForecastFrames(runDate),

    currentIndex: 0,

    playing: false,

    next: () =>
        set((state) => ({
            currentIndex:
                Math.min(
                    state.currentIndex + 1,
                    state.frames.length - 1,
                ),
        })),

    previous: () =>
        set((state) => ({
            currentIndex:
                Math.max(
                    state.currentIndex - 1,
                    0,
                ),
        })),

    select: (index) =>
        set({
            currentIndex: index,
        }),

    togglePlayback: () =>
        set((state) => ({
            playing: !state.playing,
        })),

}));