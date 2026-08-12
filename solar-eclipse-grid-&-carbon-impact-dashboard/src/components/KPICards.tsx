import React from 'react';
import { LocationForecastData, HourlyData } from '../types';

interface KPICardsProps {
  forecastData: LocationForecastData;
  selectedHourData: HourlyData;
}

export const KPICards: React.FC<KPICardsProps> = ({
  forecastData,
  selectedHourData,
}) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {/* KPI 1: Radiation Drop */}
      <div id="kpi-radiation-drop" className="relative p-4 rounded-xl bg-slate-900/80 border border-slate-800/90 shadow-xl backdrop-blur-md hover:border-amber-500/40 transition-all duration-300 group">
        <div className="flex items-center justify-between text-xs font-medium text-slate-400 mb-1">
          <span>Radiation Drop</span>
          <span className="p-1 rounded-md bg-amber-500/10 text-amber-400 text-[10px]">W/m²</span>
        </div>
        <div className="flex items-baseline gap-1.5 my-1">
          <span className="text-2xl sm:text-3xl font-bold tracking-tight text-amber-400 font-mono">
            -{selectedHourData.radiationDrop}
          </span>
          <span className="text-xs text-slate-400">W/m²</span>
        </div>
        <div className="text-[11px] text-slate-500 flex items-center justify-between mt-2 pt-2 border-t border-slate-800/60">
          <span>Peak Deficit:</span>
          <span className="font-semibold text-amber-300">-{forecastData.maxRadiationDrop} W/m²</span>
        </div>
      </div>

      {/* KPI 2: Photovoltaic Generation Drop */}
      <div id="kpi-pv-drop" className="relative p-4 rounded-xl bg-slate-900/80 border border-slate-800/90 shadow-xl backdrop-blur-md hover:border-amber-500/40 transition-all duration-300 group">
        <div className="flex items-center justify-between text-xs font-medium text-slate-400 mb-1">
          <span>PV Generation Drop</span>
          <span className="p-1 rounded-md bg-amber-500/10 text-amber-400 text-[10px]">%</span>
        </div>
        <div className="flex items-baseline gap-1.5 my-1">
          <span className="text-2xl sm:text-3xl font-bold tracking-tight text-amber-400 font-mono">
            -{selectedHourData.pvDropPercentage}%
          </span>
        </div>
        <div className="text-[11px] text-slate-500 flex items-center justify-between mt-2 pt-2 border-t border-slate-800/60">
          <span>Peak PV Reduction:</span>
          <span className="font-semibold text-amber-300">-{forecastData.maxPvDropPercentage}%</span>
        </div>
      </div>

      {/* KPI 3: Carbon Intensity Surge */}
      <div id="kpi-carbon-surge" className="relative p-4 rounded-xl bg-slate-900/80 border border-slate-800/90 shadow-xl backdrop-blur-md hover:border-red-500/40 transition-all duration-300 group">
        <div className="flex items-center justify-between text-xs font-medium text-slate-400 mb-1">
          <span>Carbon Intensity</span>
          <span className="p-1 rounded-md bg-red-500/10 text-red-400 text-[10px]">gCO₂/kWh</span>
        </div>
        <div className="flex items-baseline gap-1.5 my-1">
          <span className="text-2xl sm:text-3xl font-bold tracking-tight text-red-400 font-mono">
            {selectedHourData.actualGridCarbonIntensity}
          </span>
          {selectedHourData.carbonIntensityIncrease > 0 && (
            <span className="text-xs font-semibold text-red-400 bg-red-500/20 px-1.5 py-0.5 rounded">
              +{selectedHourData.carbonIntensityIncrease}
            </span>
          )}
        </div>
        <div className="text-[11px] text-slate-500 flex items-center justify-between mt-2 pt-2 border-t border-slate-800/60">
          <span>Peak Surge:</span>
          <span className="font-semibold text-red-300">+{forecastData.maxCarbonIncrease} gCO₂/kWh</span>
        </div>
      </div>

      {/* KPI 4: Thermal Backup Requirement */}
      <div id="kpi-thermal-backup" className="relative p-4 rounded-xl bg-slate-900/80 border border-slate-800/90 shadow-xl backdrop-blur-md hover:border-orange-500/40 transition-all duration-300 group">
        <div className="flex items-center justify-between text-xs font-medium text-slate-400 mb-1">
          <span>Thermal Gas Backup</span>
          <span className="p-1 rounded-md bg-orange-500/10 text-orange-400 text-[10px]">MW</span>
        </div>
        <div className="flex items-baseline gap-1.5 my-1">
          <span className="text-2xl sm:text-3xl font-bold tracking-tight text-orange-400 font-mono">
            +{selectedHourData.thermalBackupMW.toLocaleString()}
          </span>
          <span className="text-xs text-slate-400">MW</span>
        </div>
        <div className="text-[11px] text-slate-500 flex items-center justify-between mt-2 pt-2 border-t border-slate-800/60">
          <span>Extra Daily CO₂:</span>
          <span className="font-semibold text-orange-300">+{forecastData.co2EmittedExtraTons.toLocaleString()} Tons</span>
        </div>
      </div>
    </div>
  );
};
