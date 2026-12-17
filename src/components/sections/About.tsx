import React, { useState } from 'react';
import { motion } from 'motion/react';

interface EstimationStage {
  label: string;
  shortLabel: string;
  vertexScore: number;
  baselineScore: number;
  detail: string;
}

const ESTIMATION_STAGES: EstimationStage[] = [
  {
    label: 'Drawings',
    shortLabel: 'DWGS',
    vertexScore: 94,
    baselineScore: 76,
    detail: 'CAD & blueprint layer audit',
  },
  {
    label: 'Specifications',
    shortLabel: 'SPECS',
    vertexScore: 96,
    baselineScore: 79,
    detail: 'Material & joinery matching',
  },
  {
    label: 'RFIs',
    shortLabel: 'RFIs',
    vertexScore: 98,
    baselineScore: 74,
    detail: 'Early scope gap resolution',
  },
  {
    label: 'Addenda',
    shortLabel: 'ADDENDA',
    vertexScore: 99,
    baselineScore: 77,
    detail: 'Real-time revision tracking',
  },
  {
    label: 'Take-offs',
    shortLabel: 'TAKE-OFF',
    vertexScore: 100,
    baselineScore: 81,
    detail: 'Verified quantity schedule',
  },
  {
    label: 'Final Bid',
    shortLabel: 'BID',
    vertexScore: 100,
    baselineScore: 82,
    detail: 'Tender-ready BOQ output',
  },
];

// Chart coordinate system helpers
const CHART_W = 400;
const CHART_H = 165;
const PAD_L = 36;
const PAD_R = 16;
const PAD_T = 18;
const PAD_B = 14;
const MIN_VAL = 65;
const MAX_VAL = 102;

function getPoint(index: number, value: number) {
  const usableW = CHART_W - PAD_L - PAD_R;
  const usableH = CHART_H - PAD_T - PAD_B;
  const x = PAD_L + (index / (ESTIMATION_STAGES.length - 1)) * usableW;
  const y = PAD_T + ((MAX_VAL - value) / (MAX_VAL - MIN_VAL)) * usableH;
  return { x, y };
}

function buildSmoothPath(points: { x: number; y: number }[]) {
  if (points.length === 0) return '';
  return points.reduce((acc, pt, i, arr) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;
    const prev = arr[i - 1];
    const cpX = (prev.x + pt.x) / 2;
    return `${acc} C ${cpX} ${prev.y}, ${cpX} ${pt.y}, ${pt.x} ${pt.y}`;
  }, '');
}

const ReliableDataGraph: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(ESTIMATION_STAGES.length - 1);

  const vertexPoints = ESTIMATION_STAGES.map((stage, i) => getPoint(i, stage.vertexScore));
  const baselinePoints = ESTIMATION_STAGES.map((stage, i) => getPoint(i, stage.baselineScore));

  const vertexLinePath = buildSmoothPath(vertexPoints);
  const baselineLinePath = buildSmoothPath(baselinePoints);

  const lastPt = vertexPoints[vertexPoints.length - 1];
  const firstPt = vertexPoints[0];
  const baselineY = CHART_H - PAD_B;
  const vertexAreaPath = `${vertexLinePath} L ${lastPt.x} ${baselineY} L ${firstPt.x} ${baselineY} Z`;

  const activeStage = ESTIMATION_STAGES[activeIndex];
  const activePt = vertexPoints[activeIndex];
  const gridTicks = [100, 90, 80, 70];

  return (
    <div
      className="flex-1 mt-6 rounded-2xl border border-secondary/10 bg-white/75 backdrop-blur-sm p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(26, 127, 193, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(26, 127, 193, 0.045) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      {/* Top chart header & legend */}
      <div className="flex flex-wrap items-start justify-between gap-2 relative z-10">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-primary font-semibold block">
            Specification &amp; Bid Accuracy
          </span>
          <div className="flex items-center gap-3 mt-1.5 text-[11px] font-medium text-foreground/70">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-primary inline-block" />
              Vertex360
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 border-t-2 border-dashed border-accent inline-block" />
              Manual Avg
            </span>
          </div>
        </div>

        <div className="bg-secondary text-white px-2.5 py-1 rounded-lg flex items-center gap-2 shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="text-xs font-mono font-semibold">
            {activeStage.vertexScore}%
          </span>
          <span className="text-[10px] text-white/70 font-mono">
            (+{activeStage.vertexScore - activeStage.baselineScore}%)
          </span>
        </div>
      </div>

      {/* SVG Graph */}
      <div className="relative w-full my-2 flex-1 min-h-[155px] flex items-center">
        <svg
          viewBox={`0 0 ${CHART_W} ${CHART_H}`}
          className="w-full h-full overflow-visible"
          role="img"
          aria-label="Estimation accuracy across project stages from Drawings to Final Bid"
        >
          <defs>
            <linearGradient id="vertexAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1A7FC1" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#1A7FC1" stopOpacity="0.01" />
            </linearGradient>
            <linearGradient id="vertexBarGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1A7FC1" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#1A7FC1" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Horizontal Grid Lines & Y-Axis Ticks */}
          {gridTicks.map((tick) => {
            const { y } = getPoint(0, tick);
            return (
              <g key={tick}>
                <line
                  x1={PAD_L}
                  y1={y}
                  x2={CHART_W - PAD_R}
                  y2={y}
                  stroke="#08143A"
                  strokeOpacity={tick === 100 ? 0.14 : 0.07}
                  strokeDasharray={tick === 100 ? undefined : '3 3'}
                  strokeWidth="1"
                />
                <text
                  x={PAD_L - 6}
                  y={y + 3}
                  textAnchor="end"
                  className="fill-foreground/45 text-[9px] font-mono"
                >
                  {tick}%
                </text>
              </g>
            );
          })}

          {/* Subtle Stage Bars */}
          {vertexPoints.map((pt, i) => {
            const isActive = i === activeIndex;
            const barWidth = 18;
            const barHeight = Math.max(0, baselineY - pt.y);
            return (
              <motion.rect
                key={`bar-${ESTIMATION_STAGES[i].shortLabel}`}
                x={pt.x - barWidth / 2}
                width={barWidth}
                rx={4}
                fill="url(#vertexBarGrad)"
                stroke={isActive ? '#1A7FC1' : 'transparent'}
                strokeOpacity={0.35}
                strokeWidth={1}
                initial={{ y: baselineY, height: 0 }}
                whileInView={{ y: pt.y, height: barHeight }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
              />
            );
          })}

          {/* Active Crosshair */}
          <line
            x1={activePt.x}
            y1={PAD_T - 4}
            x2={activePt.x}
            y2={baselineY}
            stroke="#1A7FC1"
            strokeOpacity={0.35}
            strokeWidth={1}
            strokeDasharray="3 3"
          />

          {/* Area Fill under Vertex360 curve */}
          <motion.path
            d={vertexAreaPath}
            fill="url(#vertexAreaGrad)"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          />

          {/* Baseline Manual Estimation Curve */}
          <motion.path
            d={baselineLinePath}
            fill="none"
            stroke="#F99D1C"
            strokeWidth="1.75"
            strokeDasharray="4 4"
            strokeOpacity={0.85}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />

          {/* Vertex360 Precision Curve */}
          <motion.path
            d={vertexLinePath}
            fill="none"
            stroke="#1A7FC1"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />

          {/* Data Nodes + Interactive Hit Columns */}
          {ESTIMATION_STAGES.map((stage, i) => {
            const vPt = vertexPoints[i];
            const bPt = baselinePoints[i];
            const isActive = i === activeIndex;
            const colWidth = (CHART_W - PAD_L - PAD_R) / ESTIMATION_STAGES.length;

            return (
              <g
                key={stage.label}
                className="cursor-pointer"
                onMouseEnter={() => setActiveIndex(i)}
                onClick={() => setActiveIndex(i)}
              >
                {/* Invisible hover hitbox */}
                <rect
                  x={vPt.x - colWidth / 2}
                  y={PAD_T - 6}
                  width={colWidth}
                  height={CHART_H - PAD_T}
                  fill="transparent"
                />

                {/* Baseline dot */}
                <circle
                  cx={bPt.x}
                  cy={bPt.y}
                  r={isActive ? 3.5 : 2.5}
                  fill="#FFFFFF"
                  stroke="#F99D1C"
                  strokeWidth={1.75}
                />

                {/* Active pulse halo */}
                {isActive && (
                  <circle
                    cx={vPt.x}
                    cy={vPt.y}
                    r={9}
                    fill="#1A7FC1"
                    fillOpacity={0.16}
                  />
                )}

                {/* Vertex360 dot */}
                <circle
                  cx={vPt.x}
                  cy={vPt.y}
                  r={isActive ? 4.5 : 3.5}
                  fill={isActive ? '#1A7FC1' : '#FFFFFF'}
                  stroke="#1A7FC1"
                  strokeWidth={2}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Stage Axis Pills */}
      <div className="grid grid-cols-6 gap-1 relative z-10 pt-1">
        {ESTIMATION_STAGES.map((stage, i) => {
          const isActive = i === activeIndex;
          return (
            <button
              key={stage.shortLabel}
              type="button"
              onMouseEnter={() => setActiveIndex(i)}
              onClick={() => setActiveIndex(i)}
              className={`text-[9px] sm:text-[10px] font-mono py-1 rounded-md transition-colors text-center truncate ${
                isActive
                  ? 'bg-primary/10 text-primary font-bold'
                  : 'text-foreground/50 hover:text-secondary'
              }`}
            >
              {stage.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Bottom Interactive Readout */}
      <div className="border-t border-secondary/10 pt-2.5 mt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2 text-[11px] font-mono relative z-10">
        <span className="text-foreground/70 truncate">
          <strong className="text-secondary">{activeStage.label}:</strong> {activeStage.detail}
        </span>
        <span className="text-primary font-semibold shrink-0">
          {activeStage.vertexScore}% vs {activeStage.baselineScore}%
        </span>
      </div>
    </div>
  );
};

export const About: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 sm:space-y-8"
          >
            <div className="space-y-3 sm:space-y-4">
              <span className="text-xs font-mono uppercase tracking-[0.35em] sm:tracking-[0.5em] text-primary font-bold block">Behind Vertex360</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-secondary">
                Expertise in Every <br />
                <span className="text-primary">Measurement.</span>
              </h2>
            </div>
            
            <div className="space-y-4 sm:space-y-6 text-base sm:text-lg text-foreground/80 leading-relaxed max-w-xl">
              <p>
                We are a team of experienced estimators specializing in construction and joinery projects. 
                With a strong focus on accuracy, efficiency, and clear communication, we help contractors 
                deliver competitive and well-structured bids.
              </p>
              <p>
                We bring expertise in reviewing drawings, specifications, RFIs, and addendums to ensure 
                complete and reliable estimates. Our digital-first approach ensures that no detail is 
                overlooked, giving you the edge in a competitive market.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 sm:gap-8 pt-6 sm:pt-8 border-t border-secondary/10">
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-secondary">100%</p>
                <p className="text-xs sm:text-sm font-medium opacity-60 uppercase tracking-widest">Accuracy Focus</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-secondary">24/7</p>
                <p className="text-xs sm:text-sm font-medium opacity-60 uppercase tracking-widest">Tender Support</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Visual representation - Reliable Data interactive graph */}
            <div className="min-h-[420px] sm:min-h-[460px] lg:aspect-square glass rounded-3xl p-5 sm:p-8 flex flex-col justify-between overflow-hidden relative">
               <div className="absolute top-0 right-0 p-5 sm:p-8">
                  <div className="text-[64px] sm:text-[80px] font-bold text-primary/5 select-none font-mono leading-none">01</div>
               </div>
               
               <div className="space-y-3 relative z-10">
                 <div className="w-12 h-1 bg-primary mb-4 sm:mb-5" />
                 <h3 className="text-2xl sm:text-3xl font-bold text-secondary">Reliable Data</h3>
                 <p className="text-foreground/60 text-sm sm:text-base">
                   Every project starts with a clean slate and a technical grid. 
                   We analyze specifications to build a foundation for success.
                 </p>
               </div>

               <ReliableDataGraph />
            </div>
            
            {/* Floating accent elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 blur-[60px] rounded-full -z-10" />
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-accent/5 blur-[80px] rounded-full -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
