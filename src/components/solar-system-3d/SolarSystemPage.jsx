import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";
import PlanetInfoModal from "./PlanetInfoModal";

const PLANETS = [
  { name: "Mercury", radius: 1, orbit: 18, color: "#b1b1b1", speed: 0.04, description: "Mercury is the closest planet to the Sun." },
  { name: "Venus",   radius: 1.5, orbit: 25, color: "#f4e2b6", speed: 0.03, description: "Venus is the second planet from the Sun." },
  { name: "Earth",   radius: 1.6, orbit: 32, color: "#2288ff", speed: 0.025, description: "Earth is our home planet." },
  { name: "Mars",    radius: 1.2, orbit: 40, color: "#de6057", speed: 0.020, description: "Mars is known as the Red Planet." },
  { name: "Jupiter", radius: 3, orbit: 52, color: "#ffb347", speed: 0.008, description: "Jupiter is the largest planet." },
  { name: "Saturn",  radius: 2.7, orbit: 64, color: "#eedc82", speed: 0.006, description: "Saturn is famous for its rings." },
  { name: "Uranus",  radius: 2, orbit: 74, color: "#b0ecff", speed: 0.004, description: "Uranus rotates on its side." },
  { name: "Neptune", radius: 2, orbit: 84, color: "#526edb", speed: 0.003, description: "Neptune is a windy world." },
];

function OrbitRing({ radius }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[radius - 0.05, radius + 0.05, 64]} />
      <meshBasicMaterial color="white" side={THREE.DoubleSide} transparent opacity={0.3} />
    </mesh>
  );
}

function Planet({ radius, orbit, color, speed, index, timeMultiplier, onClick }) {
  const planetRef = useRef();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed * timeMultiplier + index;
    planetRef.current.position.x = Math.cos(t) * orbit;
    planetRef.current.position.z = Math.sin(t) * orbit;
  });
  return (
    <mesh ref={planetRef} onClick={onClick}>
      <sphereGeometry args={[radius, 32, 32]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

export default function SolarSystemPage() {
  const [selectedPlanet, setSelectedPlanet] = useState(null);
  const [timeMultiplier, setTimeMultiplier] = useState(1);

  return (
    <div style={{ width: "100vw", height: "100vh", background: "#000", position: "relative" }}>
      {/* Time slider UI */}
      <div style={{ position: "absolute", top: 10, left: 20, zIndex: 10, color: "white" }}>
        <label htmlFor="timeSlider">Time Speed:</label>
        <input
          id="timeSlider"
          type="range"
          min="0"
          max="10"
          step="0.1"
          value={timeMultiplier}
          onChange={(e) => setTimeMultiplier(parseFloat(e.target.value))}
          style={{ marginLeft: "10px" }}
        />
        <span style={{ marginLeft: "10px" }}>{timeMultiplier.toFixed(1)}x</span>
      </div>

      <Canvas camera={{ position: [0, 40, 120], fov: 60 }}>
        <ambientLight intensity={0.7} />
        <pointLight position={[0, 0, 0]} intensity={2.2} />
        <Stars radius={300} depth={60} count={2500} factor={12} />

        {/* Sun */}
        <mesh>
          <sphereGeometry args={[10, 40, 40]} />
          <meshStandardMaterial emissive="#ffff33" color="#ffbb22" />
        </mesh>

        {/* Orbit Rings */}
        {PLANETS.map((planet) => (
          <OrbitRing key={planet.name + "-ring"} radius={planet.orbit} />
        ))}

        {/* Planets */}
        {PLANETS.map((planet, i) => (
          <Planet
            key={planet.name}
            {...planet}
            index={i}
            timeMultiplier={timeMultiplier}
            onClick={() => setSelectedPlanet(planet)}
          />
        ))}

        <OrbitControls enablePan={false} />
      </Canvas>

      <PlanetInfoModal open={!!selectedPlanet} planet={selectedPlanet} onClose={() => setSelectedPlanet(null)} />
    </div>
  );
}
