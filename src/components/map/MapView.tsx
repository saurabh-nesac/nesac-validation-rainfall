// src/components/map/MapView.tsx

import {
    useEffect,
    useRef,
    useState,
} from "react";

import {
    Map,
    NavigationControl,
    ScaleControl,
} from "maplibre-gl";

import type {
    BfsFrame,
} from "../../core/forecast/types";

import {
    useForecastStore,
} from "../../core/state/forecastStore";

import {
    RainfallLayer,
} from "../../rendering/rainfall/rainfallLayer";

import StationMarkers from "./StationMarkers";


const BFS_SOURCE_ID =
    "bharatfs-source";

const BFS_LAYER_ID =
    "bharatfs-layer";


export default function MapView() {

    const mapContainer =
        useRef<HTMLDivElement>(null);

    const mapRef =
        useRef<Map | null>(null);

    const rainfallLayerRef =
        useRef<RainfallLayer | null>(null);

    const [mapReady, setMapReady] =
        useState(false);


    /*
     * --------------------------------------------------------
     * Forecast state
     * --------------------------------------------------------
     */

    const selectedValidTime =
        useForecastStore(
            s => s.selectedValidTime,
        );

    const wrfFrames =
        useForecastStore(
            s => s.wrfFrames,
        );

    const bfsFrames =
        useForecastStore(
            s => s.bfsFrames,
        );


    /*
     * Find products representing the same validation time.
     */

    const selectedTimestamp =
        selectedValidTime.getTime();


    const currentWrfFrame =
        wrfFrames.find(
            frame =>
                frame.validTime.getTime()
                === selectedTimestamp,
        );


    const currentBfsFrame =
        bfsFrames.find(
            frame =>
                frame.validTime.getTime()
                === selectedTimestamp,
        );


    /*
     * --------------------------------------------------------
     * Map initialization
     * --------------------------------------------------------
     */

    useEffect(() => {

        if (!mapContainer.current) {
            return;
        }

        if (mapRef.current) {
            return;
        }


        const container =
            mapContainer.current;


        const map =
            new Map({

                container,

                style: {

                    version: 8,

                    sources: {

                        esri: {

                            type: "raster",

                            tiles: [
                                "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
                            ],

                            tileSize: 256,

                        },

                    },

                    layers: [

                        {
                            id: "esri",
                            type: "raster",
                            source: "esri",
                        },

                    ],

                },

                center: [
                    92.5,
                    26.2,
                ],

                zoom: 7,

                minZoom: 5,

                maxZoom: 18,

                attributionControl: false,

            });


        mapRef.current = map;


        map.addControl(
            new NavigationControl(),
            "top-left",
        );


        map.addControl(
            new ScaleControl({
                unit: "metric",
            }),
            "bottom-left",
        );


        map.on(
            "error",
            event => {

                console.error(
                    "[MapView] MapLibre error:",
                    event.error,
                );

            },
        );


        map.on(
            "load",
            () => {

                console.info(
                    "[MapView] Map loaded.",
                );

                map.resize();

                setMapReady(true);

            },
        );


        /*
         * Resize when flexbox/layout changes.
         */

        const resizeObserver =
            new ResizeObserver(
                () => {
                    map.resize();
                },
            );


        resizeObserver.observe(
            container,
        );


        return () => {

            resizeObserver.disconnect();


            rainfallLayerRef.current
                ?.destroy();

            rainfallLayerRef.current =
                null;


            setMapReady(false);


            map.remove();

            mapRef.current = null;

        };

    }, []);


    /*
     * --------------------------------------------------------
     * WRF rainfall
     * --------------------------------------------------------
     */

    useEffect(() => {

        if (!mapReady) {
            return;
        }


        const map =
            mapRef.current;

        if (!map) {
            return;
        }


        /*
         * No WRF product exists for this validation time.
         */

        if (!currentWrfFrame) {

            console.warn(
                "[MapView] No WRF frame for:",
                selectedValidTime,
            );

            rainfallLayerRef.current
                ?.hide();

            return;
        }


        /*
         * First WRF frame.
         */

        if (!rainfallLayerRef.current) {

            const rainfallLayer =
                new RainfallLayer(
                    map,
                    {
                        tileUrl:
                            currentWrfFrame
                                .rainfallTileUrl,

                        opacity: 0.75,

                        visible: true,

                        minZoom: 5,

                        maxZoom: 10,
                    },
                );


            rainfallLayer.add();


            rainfallLayerRef.current =
                rainfallLayer;


            console.info(
                "[MapView] WRF rainfall initialized:",
                currentWrfFrame.title,
            );

            return;
        }


        /*
         * Existing layer:
         *
         * DAY1 -> DAY2 -> DAY3
         */

        rainfallLayerRef.current.show();

        rainfallLayerRef.current.setFrame(
            currentWrfFrame.rainfallTileUrl,
        );


        console.info(
            "[MapView] WRF rainfall frame:",
            currentWrfFrame.title,
            currentWrfFrame.rainfallTileUrl,
        );


    }, [
        mapReady,
        currentWrfFrame,
        selectedValidTime,
    ]);


    /*
     * --------------------------------------------------------
     * BFS image
     * --------------------------------------------------------
     */

    useEffect(() => {

        if (!mapReady) {
            return;
        }


        const map =
            mapRef.current;

        if (!map) {
            return;
        }


        /*
         * Remove previous BFS product.
         */

        if (
            map.getLayer(
                BFS_LAYER_ID,
            )
        ) {

            map.removeLayer(
                BFS_LAYER_ID,
            );

        }


        if (
            map.getSource(
                BFS_SOURCE_ID,
            )
        ) {

            map.removeSource(
                BFS_SOURCE_ID,
            );

        }


        /*
         * BFS may not have a product for every
         * selected validation time.
         */

        if (!currentBfsFrame) {

            console.warn(
                "[MapView] No BFS frame for:",
                selectedValidTime,
            );

            return;
        }


        addBfsImage(
            map,
            currentBfsFrame,
        );


    }, [
        mapReady,
        currentBfsFrame,
        selectedValidTime,
    ]);


    /*
     * --------------------------------------------------------
     * Render
     * --------------------------------------------------------
     */

    return (

        <section
            className="
                relative
                flex-1
                min-h-0
                min-w-0
            "
        >

            <div

                ref={mapContainer}

                className="
                    absolute
                    inset-0
                    h-full
                    w-full
                "

            />


            {
                mapReady
                && mapRef.current
                && (

                    <StationMarkers
                        map={
                            mapRef.current
                        }
                    />

                )
            }

        </section>

    );

}


/*
 * ============================================================
 * BFS image helper
 * ============================================================
 */

function addBfsImage(
    map: Map,
    frame: BfsFrame,
): void {

    if (
        !frame.imageUrl
    ) {

        console.error(
            "[MapView] BFS imageUrl missing.",
            frame,
        );

        return;
    }


    if (
        !frame.coordinates
        || frame.coordinates.length !== 4
    ) {

        console.error(
            "[MapView] Invalid BFS coordinates.",
            frame,
        );

        return;
    }


    try {

        map.addSource(
            BFS_SOURCE_ID,
            {

                type: "image",

                url:
                    frame.imageUrl,

                coordinates:
                    frame.coordinates,

            },
        );


        map.addLayer({

            id:
                BFS_LAYER_ID,

            type:
                "raster",

            source:
                BFS_SOURCE_ID,

            paint: {

                "raster-opacity":
                    0.6,

                "raster-fade-duration":
                    0,

            },

        });


        console.info(
            "[MapView] BFS frame:",
            frame.title,
        );


    } catch (error) {

        console.error(
            "[MapView] Failed to add BFS image.",
            {
                frame,
                error,
            },
        );

    }

}