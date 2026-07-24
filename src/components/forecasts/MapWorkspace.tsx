import ForecastToolbar from "./ForecastToolbar";
import MapView from "../map/MapView";

export default function MapWorkspace() {
    return (
        <section className="flex flex-1 min-h-0 min-w-0 flex-col overflow-hidden">

            <ForecastToolbar />

            <div className="relative flex flex-1 min-h-0 min-w-0">
                <MapView />
            </div>

        </section>
    );
}