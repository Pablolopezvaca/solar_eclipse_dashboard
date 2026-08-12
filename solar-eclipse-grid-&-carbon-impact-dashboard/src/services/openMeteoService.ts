import { EclipseLocation, LocationForecastData } from '../types';
import { processLocationData } from '../utils/eclipsePhysics';

export async function fetchOpenMeteoForecast(location: EclipseLocation): Promise<LocationForecastData> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${location.lat}&longitude=${location.lng}&hourly=direct_normal_irradiance,temperature_2m,cloud_cover,shortwave_radiation&start_date=2026-08-12&end_date=2026-08-12&timezone=Europe%2FMadrid`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Open-Meteo HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    if (data.hourly && data.hourly.time) {
      return processLocationData(location, data.hourly);
    }
  } catch (error) {
    console.warn(`Open-Meteo API fetch failed for ${location.name}, falling back to astronomical physics model:`, error);
  }

  // Return fallback calculated physics model data
  return processLocationData(location);
}

export async function fetchAllLocationsData(locations: EclipseLocation[]): Promise<Record<string, LocationForecastData>> {
  const results: Record<string, LocationForecastData> = {};
  
  // Parallel fetch with graceful fallbacks
  await Promise.all(
    locations.map(async (loc) => {
      const data = await fetchOpenMeteoForecast(loc);
      results[loc.id] = data;
    })
  );

  return results;
}
