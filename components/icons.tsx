import React from 'react';

// Replaced the GIF with a stylish 2D SVG icon for the car.
export const CarIcon: React.FC<{ className?: string, style?: React.CSSProperties }> = ({ className, style }) => (
    <svg viewBox="0 0 200 75" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
        <g stroke="black" strokeWidth="2">
            {/* Main Body */}
            <path d="M 5 45 C 10 30, 20 25, 40 25 L 75 25 C 85 15, 95 10, 110 10 L 140 10 C 150 10, 160 20, 170 25 L 195 35 L 195 55 L 5 55 Z" fill="#3B82F6" />
            
            {/* Windows */}
            <path d="M 80 26 L 105 12 L 135 12 L 158 26 Z" fill="#BFDBFE" strokeWidth="1.5" />
            <path d="M 45 27 L 75 27 L 75 42 L 45 42 Z" fill="#BFDBFE" strokeWidth="1.5" />

            {/* Wheels */}
            <g>
                <circle cx="45" cy="55" r="14" fill="#171717" />
                <circle cx="45" cy="55" r="6" fill="#E5E7EB" stroke="none" />
            </g>
            <g>
                <circle cx="155" cy="55" r="14" fill="#171717" />
                <circle cx="155" cy="55" r="6" fill="#E5E7EB" stroke="none" />
            </g>
        </g>
    </svg>
);


export const TreeIcon: React.FC<{ className?: string, style?: React.CSSProperties }> = ({ className, style }) => (
    <div className={className} style={style}>
        <svg viewBox="0 0 100 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-full">
            <polygon points="50,0 100,100 0,100" className="text-green-800/80" />
            <rect x="40" y="100" width="20" height="50" className="text-yellow-900/80" />
        </svg>
    </div>
);


export const ArrowIcon: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className, style }) => (
    <div className={className} style={style}>
        <div className="w-full h-1 bg-current rounded-full"></div>
        <div style={{
            position: 'absolute',
            right: '-4px',
            top: '50%',
            width: '0',
            height: '0',
            borderTop: '6px solid transparent',
            borderBottom: '6px solid transparent',
            borderLeft: '10px solid currentColor',
            transform: 'translateY(-50%)',
        }}></div>
    </div>
);