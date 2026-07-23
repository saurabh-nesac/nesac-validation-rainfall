import { useEffect } from "react";

import {
    Map,
    Marker,
} from "maplibre-gl";

import { stations } from "../../data/station";

interface Props {
    map: Map;
}

export default function StationMarkers({
    map,
}: Props) {

    useEffect(() => {

        const markers: Marker[] = [];

        stations.forEach((station) => {

            const element = document.createElement("div");

            element.className = "station-marker";

            element.title = station.name;

            element.onclick = () => {

                console.log(station);

            };

            const marker = new Marker({
                element,
            })
                .setLngLat([
                    station.lon,
                    station.lat,
                ])
                .addTo(map);

            markers.push(marker);

        });

        return () => {

            markers.forEach((m) => m.remove());

        };

    }, [map]);

    return null;

}