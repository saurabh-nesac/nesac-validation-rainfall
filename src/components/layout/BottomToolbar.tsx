export default function BottomToolbar() {
    return (
        <footer className="flex h-14 items-center gap-4 border-t bg-white px-6">
            <span className="text-sm text-slate-500">
                Search
            </span>

            <span className="text-sm text-slate-500">
                District
            </span>

            <span className="text-sm text-slate-500">
                Forecast
            </span>

            <span className="text-sm text-slate-500">
                Bias
            </span>
        </footer>
    );
}