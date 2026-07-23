// src/components/layout/DashboardLayout.tsx
import Header from "./Header";
import MainContent from "./MainContent";
import BottomToolbar from "./BottomToolbar";

export default function DashboardLayout() {
    return (
        <div className="flex h-screen flex-col bg-slate-100">
            <Header />

            <MainContent />

            <BottomToolbar />
        </div>
    );
}