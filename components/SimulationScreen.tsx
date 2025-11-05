import React from 'react';
import { CarIcon, ArrowIcon, TreeIcon } from './icons';
import type { SimulationOutput } from '../types';

interface SimulationScreenProps {
  angleDegrees: number;
  output: SimulationOutput;
}

const PIXELS_PER_METER = 10;
const WORLD_WIDTH_METERS = 5000; // Create a 5km long world
const WORLD_WIDTH_PX = WORLD_WIDTH_METERS * PIXELS_PER_METER;

// Generate scenery once and memoize it
const scenery = Array.from({ length: 150 }).map((_, i) => ({
    id: `tree-${i}`,
    x: Math.random() * WORLD_WIDTH_PX,
    scale: Math.random() * 0.5 + 0.75, // Vary size for depth effect
    // Place trees on the grass patch, which starts from the bottom of the road container
    y: Math.random() * 40 + 10, 
})).sort((a, b) => a.scale - b.scale); // Draw smaller (further) trees first

export const SimulationScreen: React.FC<SimulationScreenProps> = ({ angleDegrees, output }) => {
  const { distance, velocity, totalForce } = output;

  const carPosition = distance * PIXELS_PER_METER;
  
  // Scale vectors for visibility
  const velocityVectorLength = Math.abs(velocity) * 5;
  const forceVectorLength = Math.abs(totalForce) / 50;

  // Determine car direction for visual flipping
  const isMovingBackwards = velocity < -0.1;

  return (
    <div className="relative w-full h-64 md:h-96 bg-sky-700 rounded-lg overflow-hidden border-2 border-slate-700 shadow-lg flex items-center justify-center">
      {/* Sun */}
      <div className="absolute top-8 right-16 w-16 h-16 bg-yellow-300 rounded-full opacity-80 shadow-2xl"></div>

      {/* World container for rotation and camera movement */}
      <div
        className="absolute h-48"
        style={{
          width: `${WORLD_WIDTH_PX}px`,
          left: `calc(50% - ${WORLD_WIDTH_PX / 2}px)`, // Center the world initially
          transform: `translateX(${-carPosition}px) translateY(50%) rotate(${-angleDegrees}deg)`,
          transition: 'transform 0.5s ease-out', // Smooth rotation
        }}
      >
        <div className="relative w-full h-full">
            {/* Grass Ground */}
            <div className="absolute bottom-0 w-full h-36 bg-green-700"></div>

            {/* Scenery */}
            {scenery.map(tree => (
                <TreeIcon 
                    key={tree.id}
                    className="absolute bottom-0 w-16 h-24"
                    style={{
                        left: `${tree.x}px`,
                        transform: `translate(-50%, ${tree.y}px) scale(${tree.scale})`,
                        transformOrigin: 'bottom center',
                    }}
                />
            ))}

            {/* Road Surface */}
            <div className="absolute top-1/2 -translate-y-1/2 w-full h-20 bg-gray-600"></div>

            {/* Dashed line on the road */}
            <div className="absolute top-1/2 left-0 w-full h-1 border-t-4 border-dashed border-yellow-400 -translate-y-1/2"></div>
            
            {/* Car and Vectors Container */}
            <div
                className="absolute top-1/2"
                style={{ 
                    // Car's position is relative to the viewport's center thanks to parent translations
                    left: `calc(50% + ${carPosition}px)`,
                    transform: 'translate(-50%, -90%)', // Adjust vertical position for new icon
                    // Removed transition on 'left' for smoother, physics-driven movement
                }}
            >
                <div className="relative w-24 h-10">
                    <CarIcon 
                      className="w-full h-full drop-shadow-lg"
                      style={{
                        transform: `scaleX(${isMovingBackwards ? -1 : 1})`,
                        transition: 'transform 0.3s ease-in-out',
                      }}
                    />

                    {/* Velocity Vector */}
                    {Math.abs(velocity) > 0.1 && (
                        <ArrowIcon
                            className="absolute top-1/4 left-1/2 h-1 text-cyan-400 opacity-80"
                            style={{
                                width: `${velocityVectorLength}px`,
                                transformOrigin: 'left center',
                                transform: `translateX(0) ${velocity < 0 ? 'rotate(180deg)' : ''}`,
                            }}
                        />
                    )}

                    {/* Force Vector */}
                    {Math.abs(totalForce) > 1 && (
                        <ArrowIcon
                            className="absolute top-3/4 left-1/2 h-1 text-amber-400 opacity-80"
                            style={{
                                width: `${forceVectorLength}px`,
                                transformOrigin: 'left center',
                                transform: `translateX(0) ${totalForce < 0 ? 'rotate(180deg)' : ''}`,
                            }}
                        />
                    )}
                </div>
                 {/* Vector Legend */}
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-48 text-xs text-center flex justify-center gap-4 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                        <div className="w-3 h-0.5 bg-cyan-400"></div>
                        <span>Vận tốc (v)</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <div className="w-3 h-0.5 bg-amber-400"></div>
                        <span>Tổng Lực (F)</span>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};