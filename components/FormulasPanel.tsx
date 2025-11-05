import React from 'react';

const FormulaItem: React.FC<{ variable: React.ReactNode; formula: React.ReactNode }> = ({ variable, formula }) => (
  <div className="flex items-start p-2 bg-slate-700/50 rounded">
    <span className="font-mono text-cyan-300 w-32 flex-shrink-0">{variable} =</span>
    <span className="font-mono text-slate-200">{formula}</span>
  </div>
);

export const FormulasPanel: React.FC = () => {
  return (
    <div className="w-full lg:w-1/3 bg-slate-800 p-4 rounded-lg border-2 border-slate-700 shadow-lg">
      <h2 className="text-xl font-bold mb-4 text-amber-400 border-b-2 border-slate-700 pb-2">Công Thức Tính</h2>
      <div className="space-y-1 text-xs sm:text-sm">
        <h3 className="text-md font-semibold text-slate-300 mt-2">Các Lực Tác Dụng</h3>
        <FormulaItem variable={<>F<sub>ms</sub></>} formula="μ · m · g · cos(θ)" />
        <FormulaItem variable={<>F<sub>cản</sub></>} formula={<>½ · C<sub>d</sub> · ρ · A · v²</>} />
        <FormulaItem variable={<>F<sub>trọng_song_song</sub></>} formula="m · g · sin(θ)" />
        <FormulaItem variable={<>F<sub>tổng</sub></>} formula={<>F<sub>đẩy</sub> - F<sub>ms</sub> - F<sub>cản</sub> - F<sub>trọng_song_song</sub></>} />
        
        <h3 className="text-md font-semibold text-slate-300 mt-3">Đại Lượng Động học</h3>
        <FormulaItem variable="a" formula={<>F<sub>tổng</sub> / m</>} />
        <FormulaItem variable={<>v<sub>mới</sub></>} formula={<>v<sub>cũ</sub> + a · Δt</>} />
        <FormulaItem variable={<>s<sub>mới</sub></>} formula={<>s<sub>cũ</sub> + v<sub>cũ</sub> · Δt</>} />

        <h3 className="text-md font-semibold text-slate-300 mt-3">Năng Lượng & Công Suất</h3>
        <FormulaItem variable="K" formula={<>½ · m · v²</>} />
        <FormulaItem variable="U" formula="m · g · (s · sin(θ))" />
        <FormulaItem variable="P" formula={<>F<sub>đẩy</sub> · v</>} />
      </div>
    </div>
  );
};
