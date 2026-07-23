export default function Header() {
    return (
        <header className="flex h-16 items-center justify-between border-b bg-white px-6 shadow-sm">
            <h1 className="text-xl font-semibold">
                Rainfall Verification Dashboard
            </h1>

            <div className="text-sm text-slate-500">
                Phase 1 • Application Shell
            </div>
        </header>
    );
}