// src/components/layout/MainContent.tsx
import MapView from "../map/MapView";
import StationPanel from "../station/StationPanel";

export default function MainContent() {
    return (
        <main className="flex flex-1 min-h-0 overflow-hidden">
            <MapView />

            <StationPanel />
        </main>
    );
}