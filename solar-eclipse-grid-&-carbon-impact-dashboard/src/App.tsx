import React, { useEffect, useState } from 'react';
import { Download, Sun, MapPin, Zap, Flame, Info, Compass, Share2 } from 'lucide-react';
import { ECLIPSE_LOCATIONS } from './data/eclipseLocations';
import { EclipseLocation, LocationForecastData } from './types';
import { fetchAllLocationsData } from './services/openMeteoService';
import { MapComponent } from './components/MapComponent';
import { ChartComponent } from './components/ChartComponent';
import { KPICards } from './components/KPICards';
import { TimeScrubber } from './components/TimeScrubber';
import { GridEnergyMix } from './components/GridEnergyMix';

export default function App() {
  const [selectedLocation, setSelectedLocation] = useState<EclipseLocation>(ECLIPSE_LOCATIONS[0]);
  const [selectedHour, setSelectedHour] = useState<number>(20); // Default to eclipse totality peak (~20:00 CEST)
  const [forecasts, setForecasts] = useState<Record<string, LocationForecastData>>({});
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [showExportModal, setShowExportModal] = useState<boolean>(false);

  // Load Open-Meteo & Astronomical physics data
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      const data = await fetchAllLocationsData(ECLIPSE_LOCATIONS);
      setForecasts(data);
      setIsLoading(false);
    }
    loadData();
  }, []);

  const currentForecastData = forecasts[selectedLocation.id];
  const selectedHourData = currentForecastData?.hourly[selectedHour];

  const handleDownloadSingleHTML = () => {
    // Download the pre-built single HTML file 'eclipse_dashboard.html'
    const element = document.createElement('a');
    element.setAttribute('href', '/eclipse_dashboard.html');
    element.setAttribute('download', 'eclipse_dashboard.html');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-100 flex flex-col font-sans antialiased selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* Top Header Navigation */}
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 shadow-lg shadow-amber-500/10">
              <Sun className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-bold text-slate-100 tracking-tight flex items-center gap-2">
                August 12, 2026 Solar Eclipse
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/40">
                  Path of Totality
                </span>
              </h1>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Solar Irradiance, PV Generation Deficit & Grid Carbon Intensity Analyzer
              </p>
            </div>
          </div>

          {/* Location Selector & Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Dropdown Selector */}
            <div className="flex items-center gap-2 bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-xl shadow-inner">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <select
                id="location-dropdown"
                value={selectedLocation.id}
                onChange={(e) => {
                  const loc = ECLIPSE_LOCATIONS.find((l) => l.id === e.target.value);
                  if (loc) setSelectedLocation(loc);
                }}
                className="bg-transparent text-xs font-semibold text-amber-400 focus:outline-none cursor-pointer pr-1"
              >
                {ECLIPSE_LOCATIONS.map((loc) => (
                  <option key={loc.id} value={loc.id} className="bg-slate-900 text-slate-200">
                    {loc.name} ({loc.isTotality ? '100% Totality' : 'Deep Partial'})
                  </option>
                ))}
              </select>
            </div>

            {/* Standalone Download HTML button */}
            <button
              id="btn-download-html"
              onClick={handleDownloadSingleHTML}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-all shadow-lg shadow-amber-500/20"
              title="Save single standalone 'eclipse_dashboard.html' file"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download HTML</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 space-y-4">
        
        {/* Loading Overlay */}
        {isLoading || !currentForecastData || !selectedHourData ? (
          <div className="w-full h-96 rounded-2xl bg-slate-900/50 border border-slate-800/80 flex flex-col items-center justify-center gap-3">
            <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
            <div className="text-xs text-slate-400 font-mono">Loading Open-Meteo API Forecast & Eclipse Physics...</div>
          </div>
        ) : (
          <>
            {/* Top KPI Cards Row */}
            <KPICards
              forecastData={currentForecastData}
              selectedHourData={selectedHourData}
            />

            {/* Map & Floating Analytics Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-[580px]">
              
              {/* Left Column: Leaflet Map (7 Cols) */}
              <div className="lg:col-span-7 h-full">
                <MapComponent
                  locations={ECLIPSE_LOCATIONS}
                  selectedLocation={selectedLocation}
                  onSelectLocation={setSelectedLocation}
                  selectedHour={selectedHour}
                />
              </div>

              {/* Right Column: Floating Side Panel with Chart.js & Energy Mix (5 Cols) */}
              <div className="lg:col-span-5 h-full flex flex-col gap-3">
                
                {/* Chart Container */}
                <div className="flex-1 p-4 rounded-2xl bg-slate-900/80 border border-slate-800/90 shadow-2xl backdrop-blur-md flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h2 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-amber-400" />
                        Solar Radiation vs Carbon Intensity
                      </h2>
                      <p className="text-[11px] text-slate-400">
                        Diurnal impact curve for August 12, 2026
                      </p>
                    </div>
                    <div className="text-xs font-semibold font-mono text-amber-400 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                      {selectedLocation.name}
                    </div>
                  </div>

                  {/* Chart.js Canvas Component */}
                  <div className="relative flex-1 w-full min-h-[220px]">
                    <ChartComponent
                      forecastData={currentForecastData}
                      selectedHour={selectedHour}
                      onHourSelect={setSelectedHour}
                    />
                  </div>
                </div>

                {/* Grid Energy Mix Component */}
                <GridEnergyMix
                  location={selectedLocation}
                  hourlyData={selectedHourData}
                />
              </div>
            </div>

            {/* Bottom 24-Hour Interactive Scrubber */}
            <TimeScrubber
              selectedHour={selectedHour}
              onHourChange={setSelectedHour}
              selectedHourData={selectedHourData}
            />

            {/* Summary Context Banner */}
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 text-xs text-slate-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-amber-400 shrink-0" />
                <span>
                  <strong>Totality at {selectedLocation.name}:</strong> Scheduled for {selectedLocation.totalityTimeCEST} ({selectedLocation.totalityDuration} duration). PV output drops to near 0 W/m² forcing REE thermal gas reserves to ramp up.
                </span>
              </div>
              <button
                onClick={handleDownloadSingleHTML}
                className="text-amber-400 hover:text-amber-300 font-semibold underline underline-offset-2 shrink-0"
              >
                Download 'eclipse_dashboard.html'
              </button>
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/60 bg-slate-950/80 py-4 text-center text-xs text-slate-500">
        <p>August 12, 2026 European Total Solar Eclipse | Energy Sustainability & Grid Analytics | Developed by Pablo Isaac López Vaca - Data-Driven Sustainability</p>
      </footer>
    </div>
  );
}
