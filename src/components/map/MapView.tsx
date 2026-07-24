// src/components/map/MapView.tsx
import { useEffect, useRef, useState } from "react";
import {
    Map,
    NavigationControl,
    ScaleControl,
} from "maplibre-gl";

import StationMarkers from "./StationMarkers";


export default function MapView() {

    const mapContainer = useRef<HTMLDivElement>(null);

    const mapRef = useRef<Map | null>(null);

    const [mapReady, setMapReady] = useState(false);

    useEffect(() => {

        if (!mapContainer.current) return;

        if (mapRef.current) return;

        const map = new Map({

            container: mapContainer.current,

            style: {
                version: 8,

                sources: {
                    esri: {
                        type: "raster",
                        tiles: [
                            "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}"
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

            center: [92.5, 26.2],

            zoom: 7,

            minZoom: 5,

            maxZoom: 18,

            attributionControl: false,
        });

        mapRef.current = map;

        map.addControl(
            new NavigationControl(),
            "top-left"
        );

        map.addControl(
            new ScaleControl({
                unit: "metric",
            }),
            "bottom-left"
        );




        map.on("load", () => {

            // map.addSource("bharatfs", {
            //     type: "image",
            //     url: latestImage,
            //     coordinates: [
            //         [89.5, 28.0],
            //         [96.0, 28.0],
            //         [96.0, 24.0],
            //         [89.5, 24.0],
            //     ],
            // });
            map.addSource("bharatfs", {
                type: "raster",
                tiles: ["/tiles/{z}/{x}/{y}.png"],
                tileSize: 256,
            });
            map.addLayer({
                id: "bharatfs",
                type: "raster",
                source: "bharatfs",
                paint: {
                    "raster-opacity": 0.6,
                },
            });
            // map.addLayer({
            //     id: "bharatfs",
            //     type: "raster",
            //     source: "bharatfs",
            //     paint: {
            //         "raster-opacity": 0.6,
            //     },
            // });

            map.resize();

            setMapReady(true);

        });

        return () => {

            setMapReady(false);

            map.remove();

            mapRef.current = null;

        };

    }, []);

    return (
        <section className=" flex-1 min-w-0 min-h-0 ">
            <div
                ref={mapContainer}
                className="w-full h-full"
            />
            {
                mapReady &&
                mapRef.current &&
                (
                    <StationMarkers
                        map={mapRef.current}
                    />
                )
            }

        </section>
    );
}