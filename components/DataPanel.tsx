
import React from 'react';
import type { SimulationOutput } from '../types';

interface DataPanelProps {
  data: SimulationOutput;
}

const DataItem: React.FC<{ label: string; value: string; unit: string }> = ({ label, value, unit }) => (
  <div className="flex justify-between items-baseline p-2 bg-slate-700/50 rounded">
    <span className="text-sm text-slate-300">{label}</span>
    <span className="font-mono text-lg text-cyan-300">
      {value} <span className="text-xs text-slate-400">{unit}</span>
    </span>
  </div>
);

export const DataPanel: React.FC<DataPanelProps> = ({ data }) => {
  return (
    <div className="w-full lg:w-1/3 bg-slate-800 p-4 rounded-lg border-2 border-slate-700 shadow-lg">
      <h2 className="text-xl font-bold mb-4 text-amber-400 border-b-2 border-slate-700 pb-2">Bảng Kết Quả Real-time</h2>
      <div className="space-y-2">
        <DataItem label="Thời Gian" value={data.time.toFixed(2)} unit="s" />
        <DataItem label="Quãng Đường" value={data.distance.toFixed(2)} unit="m" />
        <DataItem label="Vận Tốc" value={(data.velocity * 3.6).toFixed(2)} unit="km/h" />
        <DataItem label="Gia Tốc" value={data.acceleration.toFixed(2)} unit="m/s²" />
        <DataItem label="Tổng Lực" value={data.totalForce.toFixed(2)} unit="N" />
        <DataItem label="Động Năng" value={(data.kineticEnergy / 1000).toFixed(2)} unit="kJ" />
        <DataItem label="Thế Năng" value={(data.potentialEnergy / 1000).toFixed(2)} unit="kJ" />
        <DataItem label="Công Suất" value={(data.power / 1000).toFixed(2)} unit="kW" />
      </div>
    </div>
  );
};
