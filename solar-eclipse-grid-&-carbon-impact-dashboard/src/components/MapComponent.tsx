import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { EclipseLocation } from '../types';
import { ECLIPSE_PATH_POLYGON, ECLIPSE_CENTERLINE } from '../data/eclipseLocations';

interface MapComponentProps {
  locations: EclipseLocation[];
  selectedLocation: EclipseLocation;
  onSelectLocation: (location: EclipseLocation) => void;
  selectedHour: number;
}

export const MapComponent: React.FC<MapComponentProps> = ({
  locations,
  selectedLocation,
  onSelectLocation,
  selectedHour,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    // Initialize Leaflet Map centered over Spain & Western Europe
    const map = L.map(mapContainerRef.current, {
      center: [41.5, -2.5],
      zoom: 6,
      zoomControl: false,
      attributionControl: false,
    });

    // CartoDB DarkMatter Tile Layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
      subdomains: 'abcd',
    }).addTo(map);

    // Add Zoom Control to bottom right
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Draw Path of Totality Corridor Polygon
    L.polygon(ECLIPSE_PATH_POLYGON, {
      color: '#f59e0b',
      weight: 1.5,
      opacity: 0.8,
      fillColor: '#d97706',
      fillOpacity: 0.12,
      dashArray: '4, 4',
    }).addTo(map);

    // Draw Centerline of Totality
    L.polyline(ECLIPSE_CENTERLINE, {
      color: '#fbbf24',
      weight: 2.5,
      opacity: 0.95,
    }).addTo(map);

    mapRef.current = map;

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Update Markers and selection state
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear old markers
    Object.values(markersRef.current).forEach((marker: L.Marker) => marker.remove());
    markersRef.current = {};

    locations.forEach((loc) => {
      const isSelected = loc.id === selectedLocation.id;

      // Custom HTML Marker Element
      const customIcon = L.divIcon({
        className: 'custom-eclipse-marker',
        html: `
          <div id="marker-${loc.id}" class="group relative flex items-center justify-center cursor-pointer transition-all duration-300">
            ${isSelected ? `
              <div class="absolute -inset-2 rounded-full bg-amber-500/30 blur-sm animate-pulse"></div>
            ` : ''}
            <div class="relative flex items-center justify-center w-8 h-8 rounded-full ${
              isSelected 
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/50 ring-2 ring-amber-300 scale-110' 
                : 'bg-slate-900/90 text-amber-400 border border-amber-500/40 hover:border-amber-400 hover:scale-105'
            } transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="8"/>
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
              </svg>
            </div>
            <!-- Tooltip Badge -->
            <div class="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover:flex flex-col items-center pointer-events-none z-50">
              <div class="px-2.5 py-1 rounded-md bg-slate-900/95 border border-slate-700/80 text-[11px] font-medium text-slate-200 whitespace-nowrap shadow-xl backdrop-blur-md">
                <div class="font-semibold text-amber-400">${loc.name}</div>
                <div class="text-[10px] text-slate-400">Totality: ${loc.totalityTimeCEST}</div>
              </div>
              <div class="w-2 h-2 -mt-1 rotate-45 bg-slate-900 border-r border-b border-slate-700"></div>
            </div>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      const marker = L.marker([loc.lat, loc.lng], { icon: customIcon }).addTo(map);

      marker.on('click', () => {
        onSelectLocation(loc);
      });

      markersRef.current[loc.id] = marker;
    });
  }, [locations, selectedLocation, selectedHour, onSelectLocation]);

  // Smooth flyTo on location change
  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.flyTo([selectedLocation.lat, selectedLocation.lng], 7, {
        duration: 1.2,
      });
    }
  }, [selectedLocation]);

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden border border-slate-800/80 bg-[#0a0a0c] shadow-2xl">
      {/* Map Header Overlay */}
      <div className="absolute top-4 left-4 z-[400] flex items-center gap-3 px-3.5 py-2 rounded-xl bg-slate-950/80 border border-slate-800/80 backdrop-blur-md shadow-lg">
        <div className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
        <div className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
          Path of Totality — August 12, 2026
        </div>
      </div>

      {/* Legend Overlay */}
      <div className="absolute bottom-4 left-4 z-[400] hidden sm:flex items-center gap-4 px-3.5 py-2 rounded-xl bg-slate-950/85 border border-slate-800/80 backdrop-blur-md text-[11px] text-slate-300 shadow-lg">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-1 bg-amber-400 rounded-full" />
          <span>Totality Centerline</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-2 bg-amber-500/20 border border-amber-500/60 rounded-xs" />
          <span>100% Shadow Band</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          <span>Observation Sites</span>
        </div>
      </div>

      {/* Leaflet Container */}
      <div ref={mapContainerRef} className="w-full h-full z-10" />
    </div>
  );
};
