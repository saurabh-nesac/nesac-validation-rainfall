export const MAX_RAIN_MM = 250;

export const decodeRainfall = (
    red: number,
): number => {
    return (red / 255) * MAX_RAIN_MM;
};