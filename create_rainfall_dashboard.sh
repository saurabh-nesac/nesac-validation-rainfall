#!/usr/bin/env bash

set -e

APP_NAME="rainfall-dashboard"


echo "========================================"
echo "Installing dependencies..."
echo "========================================"

npm install

# Map
npm install maplibre-gl

# State
npm install zustand

# Table
npm install @tanstack/react-table

# Charts
npm install recharts

# Icons
npm install lucide-react

# Utilities
npm install clsx

# Tailwind
npm install -D tailwindcss @tailwindcss/vite

echo "========================================"
echo "Creating project structure..."
echo "========================================"

mkdir -p src/components
mkdir -p src/pages
mkdir -p src/services
mkdir -p src/store
mkdir -p src/types
mkdir -p src/hooks
mkdir -p src/assets
mkdir -p src/styles

touch src/components/MapView.tsx
touch src/components/StationMarkers.tsx
touch src/components/StationPanel.tsx
touch src/components/DistrictSummary.tsx
touch src/components/ForecastChart.tsx
touch src/components/StationTable.tsx
touch src/components/Filters.tsx
touch src/components/Legend.tsx

touch src/pages/RainfallDashboard.tsx

touch src/store/stationStore.ts

touch src/services/stationService.ts

touch src/types/station.ts

touch src/hooks/useStations.ts

touch src/styles/globals.css

echo "========================================"
echo "Configuring Tailwind..."
echo "========================================"

cat > vite.config.ts <<'EOF'
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
});
EOF

cat > src/styles/globals.css <<'EOF'
@import "tailwindcss";

html,
body,
#root{
    width:100%;
    height:100%;
    margin:0;
}
EOF

cat > src/main.tsx <<'EOF'
import React from "react";
import ReactDOM from "react-dom/client";

import "./styles/globals.css";

import App from "./App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
EOF

cat > src/App.tsx <<'EOF'
import RainfallDashboard from "./pages/RainfallDashboard";

export default function App() {
    return <RainfallDashboard />;
}
EOF

cat > src/pages/RainfallDashboard.tsx <<'EOF'
export default function RainfallDashboard() {
    return (
        <div className="flex h-screen w-screen">
            Dashboard
        </div>
    );
}
EOF

echo "========================================"
echo "Done!"
echo "========================================"
echo
echo "Run:"
echo
echo "cd $APP_NAME"
echo "npm run dev"