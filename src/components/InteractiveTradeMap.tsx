import React, { useState } from 'react';
import { Anchor, Clock, Globe2, PackageCheck } from 'lucide-react';
import { TRADE_HUBS } from '../data/siteData';
import type { TradeHub } from '../types';

export const InteractiveTradeMap: React.FC = () => {
  const [selectedHub, setSelectedHub] = useState<TradeHub>(TRADE_HUBS[0]);

  const dubai = TRADE_HUBS[0];

  return (
    <div className="rounded-3xl bg-white border border-slate-200/80 shadow-[0_20px_50px_-16px_rgba(15,23,42,0.08)] overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Globe2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
              Global Trade &amp; Digital Operations Network
            </h3>
            <p className="text-xs text-slate-500">
              Click any regional hub marker to inspect corridor transit times &amp; specialization
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {TRADE_HUBS.map((hub) => (
            <button
              key={hub.id}
              type="button"
              onClick={() => setSelectedHub(hub)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedHub.id === hub.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {hub.name}
            </button>
          ))}
        </div>
      </div>

      {/* Stylized World Map SVG */}
      <div className="relative bg-gradient-to-b from-sky-50/70 via-white to-slate-50/80 px-3 py-4 sm:p-6">
        <svg viewBox="0 0 1000 380" className="w-full h-auto max-h-[360px]" role="img" aria-label="Global Trade Network Map">
          <defs>
            <linearGradient id="landGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>
          </defs>

          {/* Subtle latitude / longitude grid */}
          {[95, 190, 285].map((y) => (
            <line key={y} x1="0" y1={y} x2="1000" y2={y} stroke="#E2E8F0" strokeDasharray="4 6" strokeWidth="1" />
          ))}
          {[200, 400, 600, 800].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="380" stroke="#E2E8F0" strokeDasharray="4 6" strokeWidth="1" />
          ))}

          {/* Stylized Continent Silhouettes */}
          {/* North America */}
          <path
            d="M 110,75 L 250,65 L 305,120 L 265,165 L 235,205 L 185,180 L 145,140 Z"
            fill="url(#landGrad)"
            opacity="0.7"
          />
          {/* South America */}
          <path
            d="M 245,215 L 315,230 L 335,290 L 285,355 L 255,315 Z"
            fill="url(#landGrad)"
            opacity="0.65"
          />
          {/* Europe */}
          <path
            d="M 435,75 L 545,65 L 560,125 L 485,142 L 435,125 Z"
            fill="url(#landGrad)"
            opacity="0.75"
          />
          {/* Africa */}
          <path
            d="M 445,158 L 545,158 L 575,215 L 535,315 L 475,305 L 440,225 Z"
            fill="url(#landGrad)"
            opacity="0.65"
          />
          {/* Middle East & Asia */}
          <path
            d="M 555,140 L 635,130 L 690,85 L 845,95 L 860,185 L 785,235 L 710,210 L 650,215 L 575,205 Z"
            fill="url(#landGrad)"
            opacity="0.78"
          />
          {/* Southeast Asia / Oceania */}
          <path
            d="M 730,245 L 790,245 L 810,275 L 745,275 Z M 780,295 L 870,290 L 885,345 L 795,345 Z"
            fill="url(#landGrad)"
            opacity="0.65"
          />

          {/* Animated Trade Corridors radiating from Dubai Hub */}
          {TRADE_HUBS.filter((h) => h.id !== 'dubai').map((hub) => {
            const isSelected = selectedHub.id === hub.id || selectedHub.id === 'dubai';
            const midX = (dubai.x + hub.x) / 2;
            const midY = Math.min(dubai.y, hub.y) - 36;
            return (
              <path
                key={hub.id}
                d={`M ${dubai.x},${dubai.y} Q ${midX},${midY} ${hub.x},${hub.y}`}
                fill="none"
                stroke={isSelected ? '#2563EB' : '#94A3B8'}
                strokeWidth={isSelected ? 2.2 : 1.3}
                strokeDasharray="6 5"
                opacity={isSelected ? 0.85 : 0.45}
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="22"
                  to="0"
                  dur="1.8s"
                  repeatCount="indefinite"
                />
              </path>
            );
          })}

          {/* Clickable Hub Markers */}
          {TRADE_HUBS.map((hub) => {
            const active = selectedHub.id === hub.id;
            return (
              <g
                key={hub.id}
                onClick={() => setSelectedHub(hub)}
                className="cursor-pointer"
              >
                {active && (
                  <circle cx={hub.x} cy={hub.y} r="18" fill="#38BDF8" opacity="0.24">
                    <animate attributeName="r" values="12;20;12" dur="2.2s" repeatCount="indefinite" />
                  </circle>
                )}
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={active ? 8 : 6}
                  fill={active ? '#2563EB' : '#0284C7'}
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
                <text
                  x={hub.x}
                  y={hub.y - 14}
                  textAnchor="middle"
                  className="text-[11px] font-bold fill-slate-800"
                >
                  {hub.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* 3-Column Selected Hub Detail Bar */}
      <div className="bg-slate-900 text-white px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600/30 text-sky-300 flex items-center justify-center shrink-0">
            <Anchor className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs text-sky-300 font-semibold">{selectedHub.region}</div>
            <div className="font-display text-base font-bold">{selectedHub.name}</div>
            <div className="text-xs text-slate-300 mt-0.5">{selectedHub.role}</div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600/30 text-sky-300 flex items-center justify-center shrink-0">
            <PackageCheck className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs text-sky-300 font-semibold">Primary Specialization</div>
            <div className="text-sm font-medium text-white mt-0.5">{selectedHub.specialization}</div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600/30 text-sky-300 flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs text-sky-300 font-semibold">Corridor Velocity</div>
            <div className="text-sm font-bold text-white mt-0.5 tabular-nums">
              {selectedHub.transitTime}
            </div>
            <div className="text-xs text-emerald-400 font-medium tabular-nums">
              {selectedHub.volumeShare}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
