import type { Map } from "maplibre-gl";

export const RAINFALL_SOURCE_ID =
    "nesac-rainfall-source";

export function addRainfallSource(
    map: Map,
    tileUrl: string,
) {

    if (map.getSource(RAINFALL_SOURCE_ID)) {
        return;
    }

    map.addSource(
        RAINFALL_SOURCE_ID,
        {
            type: "raster",

            tiles: [
                tileUrl,
            ],

            tileSize: 256,

            minzoom: 5,

            maxzoom: 10,
        },
    );
}