// src/pages/RainfallDashboard.tsx
import Header from "../components/layout/Header.tsx";
import MainContent from "../components/layout/MainContent";
import BottomToolbar from "../components/layout/BottomToolbar";

export default function DashboardLayout() {
    return (
        <div className="flex h-screen flex-col bg-slate-100">
            <Header />

            <MainContent />

            <BottomToolbar />
        </div>
    );
}