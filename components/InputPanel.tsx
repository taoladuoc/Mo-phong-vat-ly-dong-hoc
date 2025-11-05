
import React from 'react';
import type { PhysicsParams } from '../types';

interface InputPanelProps {
  params: PhysicsParams;
  onParamChange: <K extends keyof PhysicsParams>(key: K, value: PhysicsParams[K]) => void;
  isSimulating: boolean;
}

const SliderInput: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}> = ({ label, value, min, max, step, unit, onChange }) => (
  <div className="flex flex-col">
    <div className="flex justify-between items-center mb-1">
      <label className="text-sm text-slate-300">{label}</label>
      <span className="font-mono text-amber-300 bg-slate-700 px-2 py-0.5 rounded text-sm">
        {value} <span className="text-slate-400">{unit}</span>
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={onChange}
      className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
    />
  </div>
);

export const InputPanel: React.FC<InputPanelProps> = ({ params, onParamChange }) => {
  const handleInputChange = (key: keyof PhysicsParams) => (e: React.ChangeEvent<HTMLInputElement>) => {
    onParamChange(key, parseFloat(e.target.value));
  };

  return (
    <div className="w-full lg:w-1/3 bg-slate-800 p-4 rounded-lg border-2 border-slate-700 shadow-lg">
      <h2 className="text-xl font-bold mb-4 text-amber-400 border-b-2 border-slate-700 pb-2">Bảng Điều Khiển</h2>
      <div className="space-y-4">
        <SliderInput 
          label="Khối lượng Xe (m)"
          value={params.mass}
          min={100} max={3000} step={50}
          unit="kg"
          onChange={handleInputChange('mass')}
        />
        <SliderInput 
          label="Lực Đẩy Động cơ (Fđẩy)"
          value={params.engineForce}
          min={0} max={10000} step={100}
          unit="N"
          onChange={handleInputChange('engineForce')}
        />
        <SliderInput 
          label="Góc Nghiêng (θ)"
          value={params.angleDegrees}
          min={-30} max={30} step={1}
          unit="°"
          onChange={handleInputChange('angleDegrees')}
        />
        <SliderInput 
          label="Hệ số Ma Sát (μ)"
          value={params.frictionCoefficient}
          min={0} max={1} step={0.01}
          unit=""
          onChange={handleInputChange('frictionCoefficient')}
        />
        <SliderInput 
          label="Hệ số Cản KK (Cd)"
          value={params.dragCoefficient}
          min={0} max={1.5} step={0.01}
          unit=""
          onChange={handleInputChange('dragCoefficient')}
        />
        <SliderInput 
          label="Diện tích Mặt cắt (A)"
          value={params.frontalArea}
          min={1} max={5} step={0.1}
          unit="m²"
          onChange={handleInputChange('frontalArea')}
        />
      </div>
    </div>
  );
};
