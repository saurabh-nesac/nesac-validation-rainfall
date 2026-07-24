import { useForecastStore } from "../../core/state/forecastStore";

export default function PlaybackControls() {

    const playing =
        useForecastStore(
            s => s.playing,
        );

    const next =
        useForecastStore(
            s => s.next,
        );

    const previous =
        useForecastStore(
            s => s.previous,
        );

    const toggle =
        useForecastStore(
            s => s.togglePlayback,
        );

    return (

        <div className="flex gap-2 p-3">

            <button onClick={previous}>

                ◀

            </button>

            <button onClick={toggle}>

                {playing ? "Pause" : "Play"}

            </button>

            <button onClick={next}>

                ▶

            </button>

        </div>

    );

}