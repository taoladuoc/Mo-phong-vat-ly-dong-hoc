import React, { useState, useRef, useEffect, useCallback } from 'react';
import { InputPanel } from './components/InputPanel';
import { DataPanel } from './components/DataPanel';
import { SimulationScreen } from './components/SimulationScreen';
import { FormulasPanel } from './components/FormulasPanel';
import { GRAVITY, AIR_DENSITY } from './constants';
import type { PhysicsParams, SimulationOutput } from './types';
import { SimulationStatus } from './types';

const App: React.FC = () => {
  const [params, setParams] = useState<PhysicsParams>({
    mass: 1500,
    engineForce: 3000,
    angleDegrees: 5,
    frictionCoefficient: 0.3,
    dragCoefficient: 0.3,
    frontalArea: 2.5,
  });

  const [simStatus, setSimStatus] = useState<SimulationStatus>(SimulationStatus.Stopped);
  
  const [output, setOutput] = useState<SimulationOutput>({
    time: 0, distance: 0, velocity: 0, acceleration: 0,
    totalForce: 0, kineticEnergy: 0, potentialEnergy: 0, power: 0,
  });

  const physicsState = useRef({
    time: 0,
    distance: 0,
    velocity: 0,
  });

  const animationFrameId = useRef<number>();
  const lastTimestamp = useRef<number>(0);

  const handleParamChange = useCallback(<K extends keyof PhysicsParams>(key: K, value: PhysicsParams[K]) => {
    setParams(prev => ({ ...prev, [key]: value }));
  }, []);

  const resetSimulation = () => {
    setSimStatus(SimulationStatus.Stopped);
    physicsState.current = { time: 0, distance: 0, velocity: 0 };
    setOutput({
        time: 0, distance: 0, velocity: 0, acceleration: 0,
        totalForce: 0, kineticEnergy: 0, potentialEnergy: 0, power: 0,
    });
    lastTimestamp.current = 0;
    if(animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
    }
  };

  const toggleSimulation = () => {
    setSimStatus(prev => {
        if(prev === SimulationStatus.Running) return SimulationStatus.Paused;
        return SimulationStatus.Running;
    });
  };

  const simulationLoop = useCallback((timestamp: number) => {
    if (lastTimestamp.current === 0) {
      lastTimestamp.current = timestamp;
      animationFrameId.current = requestAnimationFrame(simulationLoop);
      return;
    }

    const deltaTime = (timestamp - lastTimestamp.current) / 1000; // in seconds
    lastTimestamp.current = timestamp;
    
    // Deconstruct for easier access
    const { mass, engineForce, angleDegrees, frictionCoefficient, dragCoefficient, frontalArea } = params;
    const { time, distance, velocity } = physicsState.current;

    const angleRadians = angleDegrees * (Math.PI / 180);

    // Step 4.1: Tính các Lực Tác Dụng
    const gravityComponent = mass * GRAVITY * Math.sin(angleRadians);
    const normalForce = mass * GRAVITY * Math.cos(angleRadians);
    
    // Friction opposes velocity. If velocity is near zero, it opposes the net force that would cause motion.
    const frictionDirection = Math.abs(velocity) > 0.01 ? Math.sign(velocity) : Math.sign(engineForce - gravityComponent);
    const frictionForce = frictionCoefficient * normalForce * frictionDirection;
    
    // Air resistance always opposes velocity.
    const airResistance = 0.5 * dragCoefficient * AIR_DENSITY * frontalArea * velocity * Math.abs(velocity);

    const totalForce = engineForce - gravityComponent - frictionForce - airResistance;

    // Step 4.2: Tính các Đại Lượng Động học
    const acceleration = totalForce / mass;
    const newVelocity = velocity + acceleration * deltaTime;
    const newDistance = distance + velocity * deltaTime + 0.5 * acceleration * deltaTime * deltaTime;
    const newTime = time + deltaTime;

    // Step 4.3: Tính các Đại Lượng Năng Lượng/Công Suất
    const kineticEnergy = 0.5 * mass * newVelocity * newVelocity;
    const height = newDistance * Math.sin(angleRadians);
    const potentialEnergy = mass * GRAVITY * height;
    const power = engineForce * newVelocity;

    // Update refs for next frame
    physicsState.current = { time: newTime, distance: newDistance, velocity: newVelocity };

    // Update state for UI
    setOutput({
      time: newTime,
      distance: newDistance,
      velocity: newVelocity,
      acceleration,
      totalForce,
      kineticEnergy,
      potentialEnergy,
      power,
    });

    animationFrameId.current = requestAnimationFrame(simulationLoop);
  }, [params]);

  useEffect(() => {
    if (simStatus === SimulationStatus.Running) {
      lastTimestamp.current = 0; // Reset timestamp on resume
      animationFrameId.current = requestAnimationFrame(simulationLoop);
    } else {
      if(animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    }

    return () => {
      if(animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [simStatus, simulationLoop]);
  
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-amber-400">Game Mô Phỏng Vật Lý</h1>
          <p className="text-slate-400 mt-2">Công cụ tương tác thời gian thực cho Động học và Động lực học</p>
        </header>

        <main className="flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <InputPanel params={params} onParamChange={handleParamChange} isSimulating={simStatus === SimulationStatus.Running} />
            <DataPanel data={output} />
            <FormulasPanel />
          </div>
          
          <div className="flex flex-col items-center gap-6">
            <SimulationScreen angleDegrees={params.angleDegrees} output={output} />
            <div className="flex space-x-4">
                <button 
                    onClick={toggleSimulation}
                    className="px-8 py-3 text-lg font-semibold rounded-lg shadow-lg text-white transition-all duration-300 transform hover:scale-105 bg-cyan-600 hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75"
                >
                    {simStatus === SimulationStatus.Running ? 'Tạm Dừng' : 'Bắt Đầu'}
                </button>
                <button 
                    onClick={resetSimulation}
                    className="px-8 py-3 text-lg font-semibold rounded-lg shadow-lg text-white transition-all duration-300 transform hover:scale-105 bg-slate-600 hover:bg-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-opacity-75"
                >
                    Thiết Lập Lại
                </button>
            </div>
          </div>
        </main>
        <footer className="mt-12 text-center text-slate-500 text-sm">
            <div className="flex justify-center items-center gap-4 mb-6">
                <img src="https://dangkyhoc.com/logo.png" alt="Logo" className="h-12 w-12 object-contain" />
                <div>
                    <p className="font-semibold text-slate-300 text-base">Cung cấp bởi Nhóm Hỗ Trợ Học Tập</p>
                    <p>Học liệu & Video bài giảng SGK</p>
                </div>
            </div>
            <div className="flex justify-center gap-6 flex-wrap">
                <a 
                  href="https://zalo.me/g/tncmdq530" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 text-base"
                >
                    Nhóm tạo Video từ SGK
                </a>
                <a 
                  href="https://zalo.me/g/uditpr888" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 text-base"
                >
                    Nhóm nhận học liệu, học tập
                </a>
            </div>
        </footer>
      </div>
    </div>
  );
};

export default App;