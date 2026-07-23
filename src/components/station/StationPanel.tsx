import EmptyState from "./EmptyState";

export default function StationPanel() {
    return (
        <aside className="flex w-[420px] flex-col border-l bg-white">
            <EmptyState />
        </aside>
    );
}