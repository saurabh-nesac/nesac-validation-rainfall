// src/rendering/rainfall/rainfallLayer.ts
import type { Map } from "maplibre-gl";


const SOURCE_ID = "nesac-rainfall-source";
const LAYER_ID = "nesac-rainfall-layer";


export interface RainfallLayerOptions {

    tileUrl: string;

    opacity?: number;

    visible?: boolean;

    minZoom?: number;

    maxZoom?: number;

}


export class RainfallLayer {

    private map: Map;

    private tileUrl: string;

    private opacity: number;

    private visible: boolean;

    private minZoom: number;

    private maxZoom: number;


    constructor(
        map: Map,
        options: RainfallLayerOptions,
    ) {

        this.map = map;

        this.tileUrl = options.tileUrl;

        this.opacity =
            options.opacity ?? 0.75;

        this.visible =
            options.visible ?? true;

        this.minZoom =
            options.minZoom ?? 5;

        this.maxZoom =
            options.maxZoom ?? 10;
    }


    /**
     * Add rainfall source + layer.
     */
    add(): void {

        if (!this.map.isStyleLoaded()) {

            console.warn(
                "[RainfallLayer] Map style is not loaded.",
            );

            return;
        }


        if (!this.tileUrl) {

            console.error(
                "[RainfallLayer] tileUrl is empty.",
            );

            return;
        }


        /*
         * Remove an existing layer/source so add()
         * is deterministic.
         */

        this.remove();


        try {

            this.map.addSource(
                SOURCE_ID,
                {
                    type: "raster",

                    tiles: [
                        this.tileUrl,
                    ],

                    tileSize: 256,

                    minzoom: this.minZoom,

                    maxzoom: this.maxZoom,
                },
            );


            this.map.addLayer({

                id: LAYER_ID,

                type: "raster",

                source: SOURCE_ID,

                layout: {

                    visibility:
                        this.visible
                            ? "visible"
                            : "none",

                },

                paint: {

                    "raster-opacity":
                        this.opacity,

                    /*
                     * Keep this zero initially.
                     *
                     * We don't want MapLibre cross-fading
                     * encoded scientific values while
                     * debugging the data pipeline.
                     */
                    "raster-fade-duration": 0,

                },

            });


            console.info(
                "[RainfallLayer] Added.",
                {
                    tileUrl: this.tileUrl,
                    minZoom: this.minZoom,
                    maxZoom: this.maxZoom,
                },
            );

        } catch (error) {

            console.error(
                "[RainfallLayer] Failed to add layer.",
                error,
            );

        }

    }


    /**
     * Change forecast frame.
     *
     * Example:
     *
     * day1 -> day2
     */
    setFrame(
        tileUrl: string,
    ): void {

        if (!tileUrl) {

            console.error(
                "[RainfallLayer] Cannot set empty tile URL.",
            );

            return;
        }


        /*
         * Nothing changed.
         */
        if (tileUrl === this.tileUrl) {
            return;
        }


        this.tileUrl = tileUrl;


        /*
         * RasterSource does not provide the same simple
         * image replacement mechanism as ImageSource.
         *
         * Recreating the source is therefore the clean
         * approach for changing XYZ tile sets.
         */

        this.rebuild();

    }


    /**
     * Rebuild source/layer while preserving
     * opacity + visibility.
     */
    private rebuild(): void {

    if (!this.map.isStyleLoaded()) {
        console.warn(
            "[RainfallLayer] Cannot rebuild before style load.",
        );
        return;
    }

    this.add();
}


    /**
     * Set rainfall opacity.
     *
     * Expected range:
     *
     * 0 -> completely transparent
     * 1 -> completely opaque
     */
    setOpacity(
        opacity: number,
    ): void {

        const value =
            Math.max(
                0,
                Math.min(1, opacity),
            );


        this.opacity = value;


        if (!this.map.getLayer(LAYER_ID)) {
            return;
        }


        this.map.setPaintProperty(
            LAYER_ID,
            "raster-opacity",
            value,
        );

    }


    /**
     * Show rainfall layer.
     */
    show(): void {

        this.visible = true;


        if (!this.map.getLayer(LAYER_ID)) {
            return;
        }


        this.map.setLayoutProperty(
            LAYER_ID,
            "visibility",
            "visible",
        );

    }


    /**
     * Hide rainfall layer.
     */
    hide(): void {

        this.visible = false;


        if (!this.map.getLayer(LAYER_ID)) {
            return;
        }


        this.map.setLayoutProperty(
            LAYER_ID,
            "visibility",
            "none",
        );

    }


    /**
     * Toggle visibility.
     */
    setVisible(
        visible: boolean,
    ): void {

        if (visible) {
            this.show();
        } else {
            this.hide();
        }

    }


    /**
     * Returns true if the layer currently
     * exists in MapLibre.
     */
    exists(): boolean {

        return Boolean(
            this.map.getLayer(LAYER_ID),
        );

    }


    /**
     * Remove rainfall layer + source.
     */
    remove(): void {

        try {

            if (
                this.map.getLayer(LAYER_ID)
            ) {

                this.map.removeLayer(
                    LAYER_ID,
                );

            }


            if (
                this.map.getSource(SOURCE_ID)
            ) {

                this.map.removeSource(
                    SOURCE_ID,
                );

            }

        } catch (error) {

            console.error(
                "[RainfallLayer] Failed to remove layer.",
                error,
            );

        }

    }


    /**
     * Cleanup.
     */
    destroy(): void {

        this.remove();

    }

}