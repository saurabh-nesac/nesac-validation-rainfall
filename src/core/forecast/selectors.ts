import type {
    BfsFrame,
    WrfFrame,
} from "./types";


export function findWrfFrame(
    frames: WrfFrame[],
    validTime: Date,
): WrfFrame | undefined {

    const target =
        validTime.getTime();

    return frames.find(
        frame =>
            frame.validTime.getTime()
            === target,
    );

}


export function findBfsFrame(
    frames: BfsFrame[],
    validTime: Date,
): BfsFrame | undefined {

    const target =
        validTime.getTime();

    return frames.find(
        frame =>
            frame.validTime.getTime()
            === target,
    );

}