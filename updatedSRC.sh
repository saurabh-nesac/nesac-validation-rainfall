#!/usr/bin/env bash

set -e

echo "Creating project directory structure..."

#
# Directories
#

mkdir -p src/components/layout
mkdir -p src/components/map
mkdir -p src/components/station
mkdir -p src/components/filters
mkdir -p src/components/charts

mkdir -p src/pages
mkdir -p src/store
mkdir -p src/services
mkdir -p src/types
mkdir -p src/styles

#
# Layout
#

touch src/components/layout/Header.tsx
touch src/components/layout/DashboardLayout.tsx
touch src/components/layout/MainContent.tsx
touch src/components/layout/BottomToolbar.tsx

#
# Map
#

touch src/components/map/MapView.tsx
touch src/components/map/StationMarkers.tsx
touch src/components/map/MapLegend.tsx

#
# Station
#

touch src/components/station/StationPanel.tsx
touch src/components/station/StationInfoCard.tsx
touch src/components/station/DistrictStatisticsCard.tsx
touch src/components/station/VerificationCard.tsx
touch src/components/station/EmptyState.tsx

#
# Filters
#

touch src/components/filters/SearchBox.tsx
touch src/components/filters/DistrictFilter.tsx
touch src/components/filters/ForecastFilter.tsx
touch src/components/filters/BiasFilter.tsx

#
# Charts
#

touch src/components/charts/ForecastComparisonChart.tsx
touch src/components/charts/DistrictSummaryChart.tsx

#
# Pages
#

touch src/pages/RainfallDashboard.tsx

#
# Store
#

touch src/store/dashboardStore.ts

#
# Services
#

touch src/services/stationService.ts

#
# Types
#

touch src/types/station.ts

#
# Styles
#

touch src/styles/globals.css

echo
echo "Project skeleton created successfully."
echo

tree src || find src