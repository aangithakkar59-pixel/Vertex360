import React from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
} from 'react-simple-maps';

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const countryConfig: Record<string, { center: [number, number], zoom: number }> = {
  usa: { center: [-95, 38], zoom: 4 },
  australia: { center: [133, -25], zoom: 4 },
  uae: { center: [54, 24], zoom: 15 },
  canada: { center: [-106, 56], zoom: 3 },
  uk: { center: [-2, 54], zoom: 8 },
};

interface CountryMapProps {
  countryId: string;
  className?: string;
}

const CountryMap: React.FC<CountryMapProps> = ({ countryId, className }) => {
  const config = countryConfig[countryId] || countryConfig.usa;

  return (
    <div className={`w-full h-full flex items-center justify-center bg-[#0B1A3F] relative overflow-hidden ${className}`}>
      {/* Blueprint Grid Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{ 
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }} 
      />
      
      <ComposableMap
        projectionConfig={{
          scale: 140 * config.zoom, // Slightly bumped scale for background
          center: config.center,
        }}
        width={800}
        height={600}
        style={{ width: "120%", height: "auto", position: 'relative', zIndex: 10, opacity: 0.6 }}
      >
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill="rgba(26, 127, 193, 0.4)"
                stroke="#F99D1C"
                strokeWidth={1}
                style={{
                  default: { outline: "none" },
                  hover: { outline: "none", fill: "rgba(249, 157, 28, 0.6)" },
                  pressed: { outline: "none" },
                }}
              />
            ))
          }
        </Geographies>
      </ComposableMap>

      {/* Decorative Corners */}
      <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-white/20" />
      <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-white/20" />
      <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-white/20" />
      <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-white/20" />
    </div>
  );
};

export default CountryMap;
