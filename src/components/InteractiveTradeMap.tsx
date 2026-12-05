import React, { useState } from 'react';
import { Anchor, Clock, Globe2, PackageCheck } from 'lucide-react';
import { TRADE_HUBS } from '../data/siteData';
import type { TradeHub } from '../types';

export const InteractiveTradeMap: React.FC = () => {
  const [selectedHub, setSelectedHub] = useState<TradeHub>(TRADE_HUBS[0]);
  const dubai = TRADE_HUBS[0];

  return (
    <div className="zg-glass overflow-hidden">
      <div className="p-5 sm:p-7 border-b border-[var(--line)] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full zg-bg-grad text-[var(--ink-dark)] flex items-center justify-center shadow-[var(--shadow-glow-plat)] shrink-0">
            <Globe2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display text-lg sm:text-xl font-extrabold text-[var(--ink)]">
              Global Trade &amp; Digital Operations Network
            </h3>
            <p className="text-xs text-[var(--mute)] mt-0.5">
              Click any regional hub marker to inspect corridor transit times &amp; specialization
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {TRADE_HUBS.map((hub) => (
            <button
              key={hub.id}
              type="button"
              onClick={() => setSelectedHub(hub)}
              className={`px-3.5 py-1.5 text-xs whitespace-nowrap shrink-0 cursor-pointer zg-chip ${
                selectedHub.id === hub.id ? 'zg-chip-active' : ''
              }`}
            >
              {hub.name}
            </button>
          ))}
        </div>
      </div>

      {/* Stylized World Map SVG */}
      <div className="relative px-3 py-5 sm:p-7 bg-[var(--bg)]/70">
        <svg viewBox="0 0 1000 380" className="w-full h-auto max-h-[360px]" role="img" aria-label="Global Trade Network Map">
          <defs>
            <linearGradient id="zgLandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--map-land-a)" />
              <stop offset="100%" stopColor="var(--map-land-b)" />
            </linearGradient>
            <linearGradient id="zgRouteGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--plat2)" />
              <stop offset="100%" stopColor="var(--em2)" />
            </linearGradient>
          </defs>

          {[95, 190, 285].map((y) => (
            <line key={y} x1="0" y1={y} x2="1000" y2={y} stroke="var(--map-grid)" strokeDasharray="4 7" strokeWidth="1" />
          ))}
          {[200, 400, 600, 800].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="380" stroke="var(--map-grid)" strokeDasharray="4 7" strokeWidth="1" />
          ))}

          {/* Stylized Continent Silhouettes */}
          <path d="M 110,75 L 250,65 L 305,120 L 265,165 L 235,205 L 185,180 L 145,140 Z" fill="url(#zgLandGrad)" opacity="0.88" />
          <path d="M 245,215 L 315,230 L 335,290 L 285,355 L 255,315 Z" fill="url(#zgLandGrad)" opacity="0.82" />
          <path d="M 435,75 L 545,65 L 560,125 L 485,142 L 435,125 Z" fill="url(#zgLandGrad)" opacity="0.92" />
          <path d="M 445,158 L 545,158 L 575,215 L 535,315 L 475,305 L 440,225 Z" fill="url(#zgLandGrad)" opacity="0.82" />
          <path d="M 555,140 L 635,130 L 690,85 L 845,95 L 860,185 L 785,235 L 710,210 L 650,215 L 575,205 Z" fill="url(#zgLandGrad)" opacity="0.92" />
          <path d="M 730,245 L 790,245 L 810,275 L 745,275 Z M 780,295 L 870,290 L 885,345 L 795,345 Z" fill="url(#zgLandGrad)" opacity="0.82" />

          {/* Animated Trade Corridors */}
          {TRADE_HUBS.filter((h) => h.id !== 'dubai').map((hub) => {
            const isSelected = selectedHub.id === hub.id || selectedHub.id === 'dubai';
            const midX = (dubai.x + hub.x) / 2;
            const midY = Math.min(dubai.y, hub.y) - 38;
            return (
              <path
                key={hub.id}
                d={`M ${dubai.x},${dubai.y} Q ${midX},${midY} ${hub.x},${hub.y}`}
                fill="none"
                stroke={isSelected ? 'url(#zgRouteGrad)' : 'var(--map-route-idle)'}
                strokeWidth={isSelected ? 2.4 : 1.3}
                strokeDasharray="6 5"
                opacity={isSelected ? 0.92 : 0.48}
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
              <g key={hub.id} onClick={() => setSelectedHub(hub)} className="cursor-pointer">
                {active && (
                  <circle cx={hub.x} cy={hub.y} r="18" fill="var(--em2)" opacity="0.24">
                    <animate attributeName="r" values="12;21;12" dur="2.2s" repeatCount="indefinite" />
                  </circle>
                )}
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={active ? 8.5 : 6.2}
                  fill={active ? 'var(--em2)' : 'var(--plat)'}
                  stroke="var(--bg)"
                  strokeWidth="2.8"
                />
                <text
                  x={hub.x}
                  y={hub.y - 14}
                  textAnchor="middle"
                  className="text-[11px] font-bold fill-[var(--ink)]"
                >
                  {hub.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Obsidian Tinted Glass 3-Column Selected Hub Detail Bar */}
      <div
        className="px-6 py-5 border-t border-[var(--line)] grid grid-cols-1 md:grid-cols-3 gap-5"
        style={{ background: 'var(--card-tint)' }}
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-[var(--card2)] border border-[var(--line)] text-[var(--plat2)] flex items-center justify-center shrink-0 shadow-xs">
            <Anchor className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs text-[var(--plat)] font-bold">{selectedHub.region}</div>
            <div className="font-display text-base font-extrabold text-[var(--ink)]">
              {selectedHub.name}
            </div>
            <div className="text-xs text-[var(--mute)] mt-0.5">{selectedHub.role}</div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-[var(--card2)] border border-[var(--line)] text-[var(--plat)] flex items-center justify-center shrink-0 shadow-xs">
            <PackageCheck className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs text-[var(--plat)] font-bold">Primary Specialization</div>
            <div className="text-sm font-semibold text-[var(--ink)] mt-0.5">
              {selectedHub.specialization}
            </div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-[var(--card2)] border border-[var(--line)] text-[var(--em2)] flex items-center justify-center shrink-0 shadow-xs">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs text-[var(--plat)] font-bold">Corridor Velocity</div>
            <div className="text-sm font-bold text-[var(--ink)] mt-0.5 tabular-nums">
              {selectedHub.transitTime}
            </div>
            <div className="text-xs font-extrabold zg-text-grad tabular-nums">
              {selectedHub.volumeShare}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
