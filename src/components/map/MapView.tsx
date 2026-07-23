import { useEffect, useRef } from "react";
import {
    Map,
    NavigationControl,
    ScaleControl,
} from "maplibre-gl";

export default function MapView() {
    const mapContainer = useRef<HTMLDivElement>(null);
    const mapRef = useRef<Map | null>(null);

    useEffect(() => {
        if (!mapContainer.current) return;

        if (mapRef.current) return;

        mapRef.current = new Map({
            container: mapContainer.current,

            style:
"https://demotiles.maplibre.org/style.json",

            center: [92.5, 26.2],

            zoom: 6,

            attributionControl: false,
        });

        mapRef.current.addControl(
            new NavigationControl(),
            "top-left"
        );

        mapRef.current.addControl(
            new ScaleControl({
                unit: "metric",
            }),
            "bottom-left"
        );
        mapRef.current.on("load", () => {
            console.log("Map loaded");
            console.log(mapContainer.current?.getBoundingClientRect());

            mapRef.current?.resize();
        });

        mapRef.current.on("error", (e) => {
            console.error(e);
        });

        return () => {
            mapRef.current?.remove();
            mapRef.current = null;
        };
    }, []);

    return (
        <section className="flex-1 h-full border-red-500">
            <div
                ref={mapContainer}
                className="h-full w-full border-blue-500"
            />
        </section>
    );
}