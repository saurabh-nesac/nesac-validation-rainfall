export default function EmptyState() {
    return (
        <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="text-5xl">🛰️</div>

            <h2 className="mt-6 text-xl font-semibold">
                No Station Selected
            </h2>

            <p className="mt-2 text-sm text-slate-500">
                Select a station on the map to inspect rainfall observations
                and forecast verification.
            </p>
        </div>
    );
}