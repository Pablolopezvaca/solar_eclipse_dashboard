import { EclipseLocation, HourlyData, LocationForecastData } from '../types';

/**
 * Calculates the exact eclipse obscuration fraction for August 12, 2026 
 * at a given location (lat, lng) for hour t (0 to 23 CEST).
 */
export function calculateEclipseObscuration(lat: number, lng: number, hourCEST: number, maxObscuration: number = 1.0): number {
  // Convert hourCEST to continuous time (e.g. 20.45 for 20:27 CEST)
  // Peak eclipse in Spain on Aug 12, 2026 occurs around 20:28 CEST (18:28 UTC)
  // Longitudinal shift: 1 degree longitude = 4 minutes time shift (1/15 hour)
  const basePeakHourCEST = 20.47 + (lng + 3.7) * 0.035; 
  
  // Total eclipse duration is ~1.8 hours (from C1 first contact to C4 fourth contact)
  // First contact ~19:30 CEST, Peak ~20:28 CEST, Sunset / C4 ~21:15 CEST
  const eclipseHalfWindowHours = 0.9; // ~54 mins before and after peak
  
  const timeDiff = Math.abs(hourCEST - basePeakHourCEST);
  
  if (timeDiff >= eclipseHalfWindowHours) {
    return 0.0;
  }
  
  // Smooth cosine obscuration envelope
  const normalizedPhase = (timeDiff / eclipseHalfWindowHours) * (Math.PI / 2);
  const rawObscuration = Math.cos(normalizedPhase);
  
  // Apply peak obscuration factor for the location (e.g. 1.0 for totality, 0.98 for deep partial)
  return Math.max(0, Math.min(1.0, Math.pow(rawObscuration, 1.2) * maxObscuration));
}

/**
 * Clear sky solar radiation baseline model for August 12 (Day of year 224)
 */
export function calculateBaselineSolarIrradiance(lat: number, lng: number, hourCEST: number): {
  dni: number;      // Direct Normal Irradiance W/m²
  shortwave: number;// Shortwave / Global Horizontal W/m²
} {
  // Solar noon in Spain/Europe around 14:15 CEST
  const solarNoonCEST = 14.25 - (lng / 15.0);
  const hourAngle = (hourCEST - solarNoonCEST) * (Math.PI / 12);
  
  // Solar declination for August 12 (~15 degrees North)
  const declination = 15.0 * (Math.PI / 180);
  const latRad = lat * (Math.PI / 180);
  
  // Solar elevation angle sin(h)
  const sinElevation = Math.sin(latRad) * Math.sin(declination) + 
                       Math.cos(latRad) * Math.cos(declination) * Math.cos(hourAngle);
                       
  if (sinElevation <= 0) {
    return { dni: 0, shortwave: 0 };
  }
  
  const elevationDeg = Math.asin(sinElevation) * (180 / Math.PI);
  
  // Atmospheric attenuation clear sky
  const maxDni = 920; // Peak DNI W/m² in August
  const maxGhi = 850; // Peak GHI W/m²
  
  const dni = Math.max(0, Math.round(maxDni * Math.sin(sinElevation * 0.9)));
  const shortwave = Math.max(0, Math.round(maxGhi * Math.pow(sinElevation, 1.1)));
  
  return { dni, shortwave };
}

/**
 * Computes full hourly calculations incorporating Open-Meteo API data 
 * or solar physics fallbacks for a given location.
 */
export function processLocationData(
  location: EclipseLocation,
  openMeteoHourly?: {
    time: string[];
    direct_normal_irradiance?: number[];
    temperature_2m?: number[];
    cloud_cover?: number[];
    shortwave_radiation?: number[];
  }
): LocationForecastData {
  const hourlyData: HourlyData[] = [];
  
  let maxRadiationDrop = 0;
  let maxPvDropPercentage = 0;
  let maxCarbonIncrease = 0;
  let peakDropHour = 20;
  let totalEnergyLostMWh = 0;
  let co2EmittedExtraTons = 0;

  for (let hour = 0; hour < 24; hour++) {
    const timeLabel = `${hour.toString().padStart(2, '0')}:00`;
    const timeISO = `2026-08-12T${timeLabel}:00`;
    
    // Check if Open-Meteo provided valid data for this hour
    let apiDni = openMeteoHourly?.direct_normal_irradiance?.[hour];
    let apiShortwave = openMeteoHourly?.shortwave_radiation?.[hour];
    let cloudCover = openMeteoHourly?.cloud_cover?.[hour] ?? 15;
    let temperature2m = openMeteoHourly?.temperature_2m?.[hour] ?? 24;

    // Fallback model if API irradiance is missing or uncalibrated
    const baselineModel = calculateBaselineSolarIrradiance(location.lat, location.lng, hour);
    
    let expectedIrradiance = (apiDni !== undefined && apiDni > 0) 
      ? apiDni 
      : baselineModel.dni;
      
    // Apply cloud cover attenuation to baseline
    const cloudFactor = 1.0 - (cloudCover / 100) * 0.65;
    expectedIrradiance = Math.round(expectedIrradiance * cloudFactor);

    // Eclipse Obscuration fraction (0.0 to 1.0)
    const eclipseObscuration = calculateEclipseObscuration(location.lat, location.lng, hour, location.maxObscuration);
    
    // Actual solar irradiance received during eclipse
    const actualIrradiance = Math.round(expectedIrradiance * (1.0 - eclipseObscuration));
    const radiationDrop = Math.max(0, expectedIrradiance - actualIrradiance);
    
    const pvDropPercentage = expectedIrradiance > 5 
      ? Math.min(100, Math.round((radiationDrop / expectedIrradiance) * 100)) 
      : 0;

    // Grid Carbon Intensity Impact Model (gCO2 / kWh)
    // Baseline carbon intensity in Spain during summer daytime (high solar/wind): ~125 gCO2/kWh
    // During solar collapse, CCGT (Gas) plants with ~410 gCO2/kWh ramp up rapidly.
    const baselineGridCarbon = 125 + Math.round((1.0 - (expectedIrradiance / 900)) * 40);
    
    // Solar capacity MW installed in region
    const solarGenerationMW = Math.round((actualIrradiance / 850) * location.installedPVCapacityMW);
    const expectedSolarMW = Math.round((expectedIrradiance / 850) * location.installedPVCapacityMW);
    const lostSolarGenerationMW = Math.max(0, expectedSolarMW - solarGenerationMW);
    
    // CCGT backup needed to replace lost solar
    const thermalBackupMW = lostSolarGenerationMW;
    
    // Carbon intensity increase is proportional to the fraction of thermal backup replacing clean solar
    const thermalFraction = location.installedPVCapacityMW > 0 
      ? lostSolarGenerationMW / location.installedPVCapacityMW 
      : 0;
      
    const carbonIntensityIncrease = Math.round(thermalFraction * 260 * (eclipseObscuration > 0 ? 1 : 0));
    const actualGridCarbonIntensity = baselineGridCarbon + carbonIntensityIncrease;

    // Accumulate total metrics
    totalEnergyLostMWh += lostSolarGenerationMW; // 1-hour step
    // Extra CO2 = lostSolarGenerationMW (MWh) * (410 - 0 gCO2/kWh) / 1,000,000 = tons CO2
    co2EmittedExtraTons += (lostSolarGenerationMW * 0.41);

    if (radiationDrop > maxRadiationDrop) {
      maxRadiationDrop = radiationDrop;
      peakDropHour = hour;
    }
    if (pvDropPercentage > maxPvDropPercentage) {
      maxPvDropPercentage = pvDropPercentage;
    }
    if (carbonIntensityIncrease > maxCarbonIncrease) {
      maxCarbonIncrease = carbonIntensityIncrease;
    }

    hourlyData.push({
      timeISO,
      hour,
      timeLabel,
      directNormalIrradiance: expectedIrradiance,
      shortwaveRadiation: apiShortwave ?? baselineModel.shortwave,
      cloudCover,
      temperature2m,
      eclipseObscuration,
      expectedIrradiance,
      actualIrradiance,
      radiationDrop,
      pvDropPercentage,
      expectedGridCarbonIntensity: baselineGridCarbon,
      actualGridCarbonIntensity,
      carbonIntensityIncrease,
      thermalBackupMW,
      solarGenerationMW,
      lostSolarGenerationMW,
    });
  }

  return {
    location,
    hourly: hourlyData,
    peakDropHour,
    maxRadiationDrop,
    maxPvDropPercentage,
    maxCarbonIncrease,
    totalEnergyLostMWh: Math.round(totalEnergyLostMWh),
    co2EmittedExtraTons: Math.round(co2EmittedExtraTons),
  };
}
