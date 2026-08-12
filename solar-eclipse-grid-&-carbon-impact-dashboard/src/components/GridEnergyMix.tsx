import React from 'react';
import { HourlyData, EclipseLocation } from '../types';

interface GridEnergyMixProps {
  location: EclipseLocation;
  hourlyData: HourlyData;
}

export const GridEnergyMix: React.FC<GridEnergyMixProps> = ({
  location,
  hourlyData,
}) => {
  // Model regional energy mix at selected hour
  const solarMW = hourlyData.solarGenerationMW;
  const lostSolarMW = hourlyData.lostSolarGenerationMW;
  const ccgtGasMW = Math.round(1800 + hourlyData.thermalBackupMW); // Base gas + thermal backup
  const windMW = Math.round(3200 + (Math.sin(hourlyData.hour) * 400));
  const hydroMW = 1400;
  const nuclearMW = 2800;

  const totalGenMW = solarMW + ccgtGasMW + windMW + hydroMW + nuclearMW;

  const getPercent = (mw: number) => totalGenMW > 0 ? Math.round((mw / totalGenMW) * 100) : 0;

  return (
    <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800/90 shadow-xl backdrop-blur-md flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          Power Grid Supply Mix & Thermal Backup
        </div>
        <div className="text-xs font-mono text-slate-400">
          Total Supply: <span className="font-bold text-slate-200">{totalGenMW.toLocaleString()} MW</span>
        </div>
      </div>

      {/* Stacked Progress Bar */}
      <div className="w-full h-4 rounded-full bg-slate-950 overflow-hidden flex border border-slate-800">
        <div
          style={{ width: `${getPercent(solarMW)}%` }}
          className="bg-amber-400 transition-all duration-500 relative group"
          title={`Solar PV: ${solarMW} MW (${getPercent(solarMW)}%)`}
        />
        <div
          style={{ width: `${getPercent(ccgtGasMW)}%` }}
          className="bg-red-500 transition-all duration-500 relative group"
          title={`CCGT Thermal Gas: ${ccgtGasMW} MW (${getPercent(ccgtGasMW)}%)`}
        />
        <div
          style={{ width: `${getPercent(windMW)}%` }}
          className="bg-cyan-400 transition-all duration-500 relative group"
          title={`Wind Power: ${windMW} MW (${getPercent(windMW)}%)`}
        />
        <div
          style={{ width: `${getPercent(hydroMW)}%` }}
          className="bg-blue-500 transition-all duration-500 relative group"
          title={`Hydroelectric: ${hydroMW} MW (${getPercent(hydroMW)}%)`}
        />
        <div
          style={{ width: `${getPercent(nuclearMW)}%` }}
          className="bg-emerald-500 transition-all duration-500 relative group"
          title={`Nuclear: ${nuclearMW} MW (${getPercent(nuclearMW)}%)`}
        />
      </div>

      {/* Grid Legend & Metric Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs pt-1">
        <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/60 flex flex-col">
          <div className="flex items-center gap-1.5 text-amber-400 font-medium">
            <div className="w-2 h-2 rounded-full bg-amber-400" />
            <span>Solar PV</span>
          </div>
          <div className="font-mono text-sm font-bold text-slate-200 mt-0.5">
            {solarMW.toLocaleString()} MW
          </div>
          {lostSolarMW > 0 && (
            <div className="text-[10px] text-amber-500/90 font-mono">
              -{lostSolarMW.toLocaleString()} MW Lost
            </div>
          )}
        </div>

        <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/60 flex flex-col">
          <div className="flex items-center gap-1.5 text-red-400 font-medium">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <span>CCGT Gas (Thermal)</span>
          </div>
          <div className="font-mono text-sm font-bold text-slate-200 mt-0.5">
            {ccgtGasMW.toLocaleString()} MW
          </div>
          {hourlyData.thermalBackupMW > 0 && (
            <div className="text-[10px] text-red-400 font-mono">
              +{hourlyData.thermalBackupMW.toLocaleString()} MW Ramp
            </div>
          )}
        </div>

        <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/60 flex flex-col">
          <div className="flex items-center gap-1.5 text-cyan-400 font-medium">
            <div className="w-2 h-2 rounded-full bg-cyan-400" />
            <span>Wind Energy</span>
          </div>
          <div className="font-mono text-sm font-bold text-slate-200 mt-0.5">
            {windMW.toLocaleString()} MW
          </div>
        </div>

        <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/60 flex flex-col">
          <div className="flex items-center gap-1.5 text-blue-400 font-medium">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span>Hydro</span>
          </div>
          <div className="font-mono text-sm font-bold text-slate-200 mt-0.5">
            {hydroMW.toLocaleString()} MW
          </div>
        </div>

        <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/60 flex flex-col">
          <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Nuclear</span>
          </div>
          <div className="font-mono text-sm font-bold text-slate-200 mt-0.5">
            {nuclearMW.toLocaleString()} MW
          </div>
        </div>
      </div>
    </div>
  );
};
