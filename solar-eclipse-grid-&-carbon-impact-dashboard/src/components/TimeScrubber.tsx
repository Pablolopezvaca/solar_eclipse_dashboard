import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, FastForward } from 'lucide-react';
import { HourlyData } from '../types';

interface TimeScrubberProps {
  selectedHour: number;
  onHourChange: (hour: number) => void;
  selectedHourData: HourlyData;
}

export const TimeScrubber: React.FC<TimeScrubberProps> = ({
  selectedHour,
  onHourChange,
  selectedHourData,
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1000); // ms per hour

  useEffect(() => {
    let interval: any = null;
    if (isPlaying) {
      interval = setInterval(() => {
        onHourChange((selectedHour + 1) % 24);
      }, playbackSpeed);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, selectedHour, playbackSpeed, onHourChange]);

  // Phase badge calculation
  const obscuration = selectedHourData.eclipseObscuration;
  let phaseText = 'Standard Daylight';
  let phaseColor = 'bg-slate-800 text-slate-300 border-slate-700';

  if (obscuration >= 0.99) {
    phaseText = 'Totality Phase (C2 - C3)';
    phaseColor = 'bg-amber-500/20 text-amber-300 border-amber-500/50 animate-pulse';
  } else if (obscuration > 0.1) {
    phaseText = 'Partial Eclipse Phase';
    phaseColor = 'bg-orange-500/20 text-orange-300 border-orange-500/50';
  } else if (selectedHour >= 21 || selectedHour <= 6) {
    phaseText = 'Night / Sunset';
    phaseColor = 'bg-slate-900 text-slate-500 border-slate-800';
  }

  return (
    <div className="w-full p-4 rounded-xl bg-slate-900/80 border border-slate-800/90 backdrop-blur-md shadow-xl flex flex-col gap-3">
      {/* Time Header & Player Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            id="btn-play-pause"
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition-all shadow-lg shadow-amber-500/30"
            title={isPlaying ? 'Pause Simulation' : 'Play Timeline'}
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
          </button>
          <button
            id="btn-reset"
            onClick={() => {
              setIsPlaying(false);
              onHourChange(20); // Jump to eclipse peak (~20:00 CEST)
            }}
            className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700/60 transition-all text-xs flex items-center gap-1.5"
            title="Jump to Eclipse Peak (20:00 CEST)"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Peak (20:00)</span>
          </button>

          {/* Speed Selector */}
          <div className="flex items-center gap-1 bg-slate-950/60 p-1 rounded-lg border border-slate-800">
            {[1500, 800, 300].map((speed, i) => {
              const labels = ['1x', '2x', '4x'];
              return (
                <button
                  key={speed}
                  onClick={() => setPlaybackSpeed(speed)}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-all ${
                    playbackSpeed === speed
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {labels[i]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Current Time Badge */}
        <div className="flex items-center gap-3">
          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${phaseColor}`}>
            {phaseText}
          </span>
          <div className="text-right">
            <div className="text-xs text-slate-400 font-mono">August 12, 2026</div>
            <div className="text-xl font-bold font-mono text-amber-400">
              {selectedHourData.timeLabel} <span className="text-xs font-sans text-slate-400">CEST</span>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Range Scrubber */}
      <div className="relative pt-2 pb-1">
        <input
          id="time-scrubber-slider"
          type="range"
          min="0"
          max="23"
          step="1"
          value={selectedHour}
          onChange={(e) => onHourChange(parseInt(e.target.value, 10))}
          className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
        />

        {/* Hour Ticks & Eclipse Zone Highlight */}
        <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1.5 px-0.5">
          <span>00:00</span>
          <span>04:00</span>
          <span>08:00</span>
          <span>12:00</span>
          <span>16:00</span>
          <span className="text-amber-400 font-bold">19:30 C1</span>
          <span className="text-amber-400 font-bold bg-amber-500/20 px-1 rounded">20:28 Totality</span>
          <span className="text-amber-400 font-bold">21:15 C4</span>
          <span>23:00</span>
        </div>
      </div>
    </div>
  );
};
