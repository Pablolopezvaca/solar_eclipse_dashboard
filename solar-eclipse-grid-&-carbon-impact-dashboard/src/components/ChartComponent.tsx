import React, { useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ChartOptions,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { LocationForecastData } from '../types';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface ChartComponentProps {
  forecastData: LocationForecastData;
  selectedHour: number;
  onHourSelect?: (hour: number) => void;
}

export const ChartComponent: React.FC<ChartComponentProps> = ({
  forecastData,
  selectedHour,
  onHourSelect,
}) => {
  const chartRef = useRef<ChartJS<'line'>>(null);

  const labels = forecastData.hourly.map((h) => h.timeLabel);
  const baselineIrradiance = forecastData.hourly.map((h) => h.expectedIrradiance);
  const actualIrradiance = forecastData.hourly.map((h) => h.actualIrradiance);
  const carbonIntensity = forecastData.hourly.map((h) => h.actualGridCarbonIntensity);

  const data = {
    labels,
    datasets: [
      {
        label: 'Expected Solar Irradiance (W/m²)',
        data: baselineIrradiance,
        borderColor: 'rgba(251, 191, 36, 0.4)', // Amber 400 soft
        borderWidth: 1.5,
        borderDash: [4, 4],
        pointRadius: 0,
        yAxisID: 'yIrradiance',
        tension: 0.3,
      },
      {
        label: 'Eclipse Solar Irradiance (W/m²)',
        data: actualIrradiance,
        borderColor: '#f59e0b', // Amber 500
        backgroundColor: (context: any) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 200);
          gradient.addColorStop(0, 'rgba(245, 158, 11, 0.35)');
          gradient.addColorStop(1, 'rgba(245, 158, 11, 0.0)');
          return gradient;
        },
        borderWidth: 2.5,
        pointRadius: (ctx: any) => (ctx.dataIndex === selectedHour ? 6 : 0),
        pointBackgroundColor: '#fbbf24',
        pointBorderColor: '#0f172a',
        pointBorderWidth: 2,
        fill: true,
        yAxisID: 'yIrradiance',
        tension: 0.3,
      },
      {
        label: 'Grid Carbon Intensity (gCO₂/kWh)',
        data: carbonIntensity,
        borderColor: '#ef4444', // Red 500
        backgroundColor: 'transparent',
        borderWidth: 2,
        pointRadius: (ctx: any) => (ctx.dataIndex === selectedHour ? 6 : 0),
        pointBackgroundColor: '#ef4444',
        pointBorderColor: '#0f172a',
        pointBorderWidth: 2,
        yAxisID: 'yCarbon',
        tension: 0.35,
      },
    ],
  };

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    onClick: (_event, elements) => {
      if (elements.length > 0 && onHourSelect) {
        onHourSelect(elements[0].index);
      }
    },
    plugins: {
      legend: {
        display: true,
        position: 'top',
        align: 'end',
        labels: {
          color: '#94a3b8',
          boxWidth: 12,
          boxHeight: 12,
          padding: 12,
          font: {
            family: 'Inter, sans-serif',
            size: 11,
            weight: 500,
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        titleColor: '#f8fafc',
        bodyColor: '#cbd5e1',
        borderColor: '#334155',
        borderWidth: 1,
        padding: 12,
        boxPadding: 6,
        usePointStyle: true,
        callbacks: {
          title: (tooltipItems) => `Time: ${tooltipItems[0].label} CEST`,
          label: (context) => {
            let label = context.dataset.label || '';
            if (label) label += ': ';
            if (context.parsed.y !== null) {
              label += Math.round(context.parsed.y);
            }
            return label;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(51, 65, 85, 0.3)',
        },
        ticks: {
          color: '#64748b',
          font: {
            size: 10,
            family: 'Inter, sans-serif',
          },
          maxRotation: 0,
        },
      },
      yIrradiance: {
        type: 'linear',
        display: true,
        position: 'left',
        title: {
          display: true,
          text: 'Irradiance (W/m²)',
          color: '#f59e0b',
          font: {
            size: 10,
            weight: 'bold',
          },
        },
        grid: {
          color: 'rgba(51, 65, 85, 0.3)',
        },
        ticks: {
          color: '#94a3b8',
          font: {
            size: 10,
          },
        },
        min: 0,
        max: 1000,
      },
      yCarbon: {
        type: 'linear',
        display: true,
        position: 'right',
        title: {
          display: true,
          text: 'gCO₂ / kWh',
          color: '#ef4444',
          font: {
            size: 10,
            weight: 'bold',
          },
        },
        grid: {
          drawOnChartArea: false, // avoid overlapping grid lines
        },
        ticks: {
          color: '#f87171',
          font: {
            size: 10,
          },
        },
        min: 100,
        max: 450,
      },
    },
  };

  useEffect(() => {
    if (chartRef.current) {
      chartRef.current.update();
    }
  }, [selectedHour]);

  return (
    <div className="w-full h-full min-h-[260px] p-1">
      <Line ref={chartRef} data={data} options={options} />
    </div>
  );
};
