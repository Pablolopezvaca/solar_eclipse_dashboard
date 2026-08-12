export interface EclipseLocation {
  id: string;
  name: string;
  region: string;
  country: string;
  lat: number;
  lng: number;
  totalityDuration: string; // e.g. "1m 42s"
  totalityTimeCEST: string; // e.g. "20:27 CEST"
  totalityTimeUTC: string;  // e.g. "18:27 UTC"
  isTotality: boolean;      // true if in totality path, false if partial
  maxObscuration: number;   // e.g. 1.0 (100%) or 0.98 (98%)
  installedPVCapacityMW: number; // local regional PV capacity estimate
}

export interface HourlyData {
  timeISO: string;
  hour: number;             // 0 to 23
  timeLabel: string;        // "19:00", "20:00" etc.
  directNormalIrradiance: number; // W/m² (Open-Meteo or model)
  shortwaveRadiation: number;     // W/m²
  cloudCover: number;             // %
  temperature2m: number;          // °C
  
  // Eclipse calculated parameters
  eclipseObscuration: number;     // 0.0 to 1.0
  expectedIrradiance: number;     // W/m² without eclipse
  actualIrradiance: number;       // W/m² with eclipse
  radiationDrop: number;          // W/m²
  pvDropPercentage: number;       // %
  
  // Grid & Carbon intensity impact
  expectedGridCarbonIntensity: number; // gCO2/kWh
  actualGridCarbonIntensity: number;   // gCO2/kWh
  carbonIntensityIncrease: number;     // gCO2/kWh
  thermalBackupMW: number;             // MW of gas/thermal needed
  solarGenerationMW: number;           // MW generated
  lostSolarGenerationMW: number;       // MW lost due to eclipse
}

export interface LocationForecastData {
  location: EclipseLocation;
  hourly: HourlyData[];
  peakDropHour: number;
  maxRadiationDrop: number; // W/m²
  maxPvDropPercentage: number; // %
  maxCarbonIncrease: number; // gCO2/kWh
  totalEnergyLostMWh: number; // MWh lost during eclipse window
  co2EmittedExtraTons: number; // Extra tons of CO2 emitted due to thermal backup
}

export interface GridEnergyMix {
  solarMW: number;
  windMW: number;
  ccgtGasMW: number;
  hydroMW: number;
  nuclearMW: number;
  totalMW: number;
  co2Factor: number; // gCO2/kWh
}
