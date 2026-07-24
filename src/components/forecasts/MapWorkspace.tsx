//src\components\forecasts\MapWorkspace.tsx
import ForecastToolbar from "./ForecastToolbar";


import MapView from "../map/MapView";

export default function MapWorkspace() {

    return (

        <section className="flex flex-1 flex-col overflow-hidden">

            <ForecastToolbar />


            <div className="flex-1 relative">

                <MapView />

            </div>

        </section>

    );

}