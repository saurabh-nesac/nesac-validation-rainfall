// src/components/layout/MainContent.tsx
import MapWorkspace from "../forecasts/MapWorkspace";
import StationPanel from "../station/StationPanel";

export default function MainContent() {
    return (
        <main className="flex flex-1 min-h-0 min-w-0 overflow-hidden">

            <MapWorkspace />

            <StationPanel />

        </main>
    );
}