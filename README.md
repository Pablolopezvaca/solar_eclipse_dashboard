# 🌘 2026 Solar Eclipse: Grid & Carbon Impact Simulator

Live Demo: [https://solar-eclipse-dashboard.vercel.app/]

## Overview
This project was built to coincide with the August 12, 2026 European total solar eclipse. It serves as an interactive stress test for the power grid, demonstrating how an abrupt loss of solar irradiance impacts renewable energy generation and triggers an immediate surge in the grid's carbon intensity. 

Instead of a standard astronomical tracker, this dashboard processes climate data to output actionable environmental metrics, linking meteorological anomalies directly to Scope 2 emission factors.

## How It Works
The application integrates live and forecasted weather data to simulate grid behavior during the eclipse window:
1. **Data Ingestion:** Fetches real-time localized Direct Normal Irradiance (DNI), cloud cover, and temperature via the Open-Meteo API.
2. **Physics Engine:** Applies a custom astronomical obscuration model based on coordinates along the path of totality to calculate the exact radiation drop (W/m²).
3. **Grid Simulation:** Translates the loss of irradiance into a deficit of Photovoltaic (PV) megawatt output.
4. **Carbon Surge Calculation:** Simulates the market's response by ramping up Combined Cycle Gas Turbines (CCGT) to cover the PV deficit, calculating the localized spike in grid carbon intensity (gCO2/kWh) and total extra CO2 emitted.

## Technical Stack
* **Frontend:** React, TypeScript, Vite.
* **Styling:** Tailwind CSS (Dark minimalist aesthetic).
* **Mapping & Viz:** Leaflet.js (CartoDB DarkMatter basemap), Chart.js.
* **Data Sources:** Open-Meteo API (Weather & Solar Irradiance).

## Key Metrics Tracked
* Active Radiation Drop (W/m²)
* PV Generation Deficit (%)
* Grid Carbon Intensity Surge (gCO2/kWh)
* Thermal Gas Backup Requirement (MW)

---

## 🇪🇸 Resumen en Español

**Simulador de Impacto Energético y Huella de Carbono (Eclipse 2026)**

Proyecto desarrollado a raíz del eclipse solar del 12 de agosto de 2026. La aplicación es un simulador técnico del impacto de este evento sobre la infraestructura energética y las emisiones de Gases de Efecto Invernadero (GEI).

**Funcionamiento:**
La app cruza datos climáticos de la API de Open-Meteo con un modelo de oscurecimiento solar. Al calcular la caída exacta de radiación (W/m²) en nodos específicos, el sistema simula la pérdida fotovoltaica y la necesidad de inyectar energía térmica (gas) de respaldo a la red. 

El resultado es la visualización estructurada y en tiempo real del "pico" de intensidad de carbono (gCO2/kWh) generado por la anomalía. Es un ejercicio práctico de automatización de datos climáticos enfocado en la trazabilidad ambiental y el reporte de indicadores ESG.

**Tecnologías:** React, TypeScript, Leaflet, Chart.js, Open-Meteo API.
