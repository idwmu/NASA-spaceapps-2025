import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Text } from '@react-three/drei';

// Planet component
function Planet({ 
  position, 
  size, 
  color, 
  orbitRadius, 
  orbitSpeed, 
  name, 
  texture,
  onClick 
}) {
  const planetRef = useRef();
  const orbitRef = useRef();

  useFrame((state) => {
    if (orbitRef.current) {
      orbitRef.current.rotation.y += orbitSpeed;
    }
    if (planetRef.current) {
      planetRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group ref={orbitRef}>
      <mesh
        ref={planetRef}
        position={[orbitRadius, 0, 0]}
        onClick={() => onClick && onClick(name)}
      >
        <sphereGeometry args={[size, 32, 32]} />
        <meshPhongMaterial color={color} />
      </mesh>
      
      {/* Orbit line */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[orbitRadius - 0.01, orbitRadius + 0.01, 64]} />
        <meshBasicMaterial color={0x444444} transparent opacity={0.3} />
      </mesh>
      
      {/* Planet label */}
      <Text
        position={[orbitRadius, size + 0.3, 0]}
        fontSize={0.15}
        color="#00d4ff"
        anchorX="center"
        anchorY="middle"
      >
        {name}
      </Text>
    </group>
  );
}

// Sun component
function Sun({ onClick }) {
  const sunRef = useRef();
  
  useFrame(() => {
    if (sunRef.current) {
      sunRef.current.rotation.y += 0.005;
    }
  });

  return (
    <group>
      <mesh ref={sunRef} onClick={() => onClick && onClick('Sun')}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial color={0xffaa00} />
      </mesh>
      
      {/* Sun glow */}
      <mesh>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshBasicMaterial 
          color={0xffaa00} 
          transparent 
          opacity={0.3}
        />
      </mesh>
      
      <Text
        position={[0, 0.8, 0]}
        fontSize={0.2}
        color="#ffaa00"
        anchorX="center"
        anchorY="middle"
      >
        Sun
      </Text>
    </group>
  );
}

const SolarSystem = () => {
  const [selectedPlanet, setSelectedPlanet] = useState(null);
  const [animationSpeed, setAnimationSpeed] = useState(1);

  const planetData = {
    Mercury: {
      size: 0.08,
      color: 0x8c6239,
      orbitRadius: 1.5,
      orbitSpeed: 0.04,
      info: {
        description: "The smallest planet in our solar system and nearest to the Sun.",
        facts: [
          "No atmosphere",
          "Temperatures: -173°C to 427°C",
          "Day: 59 Earth days",
          "Year: 88 Earth days"
        ]
      }
    },
    Venus: {
      size: 0.12,
      color: 0xffc649,
      orbitRadius: 2.2,
      orbitSpeed: 0.035,
      info: {
        description: "The hottest planet in our solar system with a thick, toxic atmosphere.",
        facts: [
          "Thick CO2 atmosphere",
          "Surface temperature: 462°C",
          "Day: 243 Earth days",
          "Year: 225 Earth days"
        ]
      }
    },
    Earth: {
      size: 0.13,
      color: 0x6b93d6,
      orbitRadius: 3,
      orbitSpeed: 0.03,
      info: {
        description: "Our home planet, the only known planet with life.",
        facts: [
          "71% covered by water",
          "Oxygen-rich atmosphere",
          "Day: 24 hours",
          "Year: 365.25 days"
        ]
      }
    },
    Mars: {
      size: 0.1,
      color: 0xc1440e,
      orbitRadius: 4,
      orbitSpeed: 0.025,
      info: {
        description: "The Red Planet, with polar ice caps and the largest volcano in the solar system.",
        facts: [
          "Iron oxide gives red color",
          "Two small moons",
          "Day: 24.6 hours",
          "Year: 687 Earth days"
        ]
      }
    },
    Jupiter: {
      size: 0.35,
      color: 0xd8ca9d,
      orbitRadius: 6,
      orbitSpeed: 0.02,
      info: {
        description: "The largest planet, a gas giant with a Great Red Spot storm.",
        facts: [
          "79 known moons",
          "Great Red Spot storm",
          "Day: 9.9 hours",
          "Year: 12 Earth years"
        ]
      }
    },
    Saturn: {
      size: 0.3,
      color: 0xfad5a5,
      orbitRadius: 8,
      orbitSpeed: 0.015,
      info: {
        description: "Famous for its prominent ring system made of ice and rock particles.",
        facts: [
          "82 known moons",
          "Prominent ring system",
          "Day: 10.7 hours",
          "Year: 29 Earth years"
        ]
      }
    },
    Uranus: {
      size: 0.2,
      color: 0x4fd0e7,
      orbitRadius: 10,
      orbitSpeed: 0.01,
      info: {
        description: "An ice giant that rotates on its side and has faint rings.",
        facts: [
          "Rotates on its side",
          "27 known moons",
          "Day: 17.2 hours",
          "Year: 84 Earth years"
        ]
      }
    },
    Neptune: {
      size: 0.19,
      color: 0x4b70dd,
      orbitRadius: 12,
      orbitSpeed: 0.008,
      info: {
        description: "The windiest planet with the strongest winds in the solar system.",
        facts: [
          "Strongest winds (2,100 km/h)",
          "14 known moons",
          "Day: 16.1 hours",
          "Year: 165 Earth years"
        ]
      }
    },
    Sun: {
      info: {
        description: "The star at the center of our solar system that provides light and heat.",
        facts: [
          "99.86% of solar system mass",
          "Surface temperature: 5,778K",
          "Core temperature: 15 million°C",
          "Nuclear fusion powers it"
        ]
      }
    }
  };

  const handlePlanetClick = (planetName) => {
    setSelectedPlanet(planetName);
  };

  return (
    <div className="star-background" style={{ 
      width: '100%', 
      height: '100vh', 
      position: 'relative'
    }}>
      {/* 3D Scene */}
      <Canvas
        camera={{ position: [0, 5, 15], fov: 60 }}
        style={{ background: 'transparent' }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.1} />
        <pointLight position={[0, 0, 0]} intensity={2} color={0xffaa00} />
        
        {/* Stars background */}
        <Stars 
          radius={300} 
          depth={60} 
          count={20000} 
          factor={7} 
          saturation={0} 
          fade={true}
        />
        
        {/* Sun */}
        <Sun onClick={handlePlanetClick} />
        
        {/* Planets */}
        {Object.entries(planetData).filter(([name]) => name !== 'Sun').map(([name, data]) => (
          <Planet
            key={name}
            name={name}
            size={data.size}
            color={data.color}
            orbitRadius={data.orbitRadius}
            orbitSpeed={data.orbitSpeed * animationSpeed}
            onClick={handlePlanetClick}
          />
        ))}
        
        {/* Controls */}
        <OrbitControls
          enableZoom={true}
          enablePan={true}
          enableRotate={true}
          minDistance={5}
          maxDistance={30}
          autoRotate={false}
        />
      </Canvas>

      {/* Planet Info Panel */}
      {selectedPlanet && planetData[selectedPlanet] && (
        <div style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          background: 'rgba(0, 0, 0, 0.9)',
          backdropFilter: 'blur(15px)',
          border: '2px solid rgba(0, 212, 255, 0.3)',
          borderRadius: '20px',
          padding: '25px',
          maxWidth: '400px',
          color: 'white'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <h2 style={{ 
              color: '#00d4ff', 
              marginTop: 0, 
              fontSize: '24px',
              marginBottom: '15px'
            }}>
              {selectedPlanet}
            </h2>
            <button
              onClick={() => setSelectedPlanet(null)}
              style={{
                background: 'none',
                border: 'none',
                color: '#00d4ff',
                fontSize: '20px',
                cursor: 'pointer',
                padding: '5px'
              }}
            >
              ×
            </button>
          </div>
          
          <p style={{ 
            fontSize: '16px',
            lineHeight: '1.6',
            marginBottom: '20px',
            color: 'rgba(255, 255, 255, 0.9)'
          }}>
            {planetData[selectedPlanet].info.description}
          </p>
          
          <h3 style={{ 
            color: '#00d4ff', 
            fontSize: '18px',
            marginBottom: '10px'
          }}>
            Key Facts
          </h3>
          
          <ul style={{ 
            paddingLeft: '20px', 
            margin: 0,
            lineHeight: '1.8'
          }}>
            {planetData[selectedPlanet].info.facts.map((fact, index) => (
              <li key={index} style={{ 
                marginBottom: '8px',
                fontSize: '14px',
                color: 'rgba(255, 255, 255, 0.8)'
              }}>
                {fact}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Controls Panel */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        right: '20px',
        background: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(0, 212, 255, 0.3)',
        borderRadius: '15px',
        padding: '20px',
        color: 'white',
        minWidth: '250px'
      }}>
        <h3 style={{ 
          color: '#00d4ff', 
          marginTop: 0, 
          fontSize: '18px',
          marginBottom: '15px'
        }}>
          Solar System Controls
        </h3>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ 
            display: 'block', 
            fontSize: '14px', 
            marginBottom: '8px',
            color: 'rgba(255, 255, 255, 0.9)'
          }}>
            Animation Speed: {animationSpeed}x
          </label>
          <input
            type="range"
            min="0"
            max="3"
            step="0.1"
            value={animationSpeed}
            onChange={(e) => setAnimationSpeed(parseFloat(e.target.value))}
            style={{
              width: '100%',
              background: 'rgba(0, 212, 255, 0.3)',
              outline: 'none'
            }}
          />
        </div>

        <div style={{ fontSize: '12px', lineHeight: '1.5', marginBottom: '15px' }}>
          <p style={{ margin: '5px 0', color: 'rgba(255, 255, 255, 0.8)' }}>
            🖱️ Left click + drag to rotate view
          </p>
          <p style={{ margin: '5px 0', color: 'rgba(255, 255, 255, 0.8)' }}>
            🔍 Scroll to zoom in/out
          </p>
          <p style={{ margin: '5px 0', color: 'rgba(255, 255, 255, 0.8)' }}>
            🪐 Click planets to learn more
          </p>
        </div>
        
        <button
          onClick={() => setSelectedPlanet(null)}
          style={{
            background: 'linear-gradient(135deg, #00d4ff 0%, #0099cc 100%)',
            border: 'none',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '25px',
            fontSize: '12px',
            cursor: 'pointer',
            width: '100%',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            fontWeight: '600'
          }}
        >
          Reset View
        </button>
      </div>

      {/* Title */}
      <div style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        textAlign: 'right'
      }}>
        <h1 style={{
          color: '#00d4ff',
          fontSize: '36px',
          fontWeight: '700',
          margin: 0,
          textShadow: '0 0 30px rgba(0, 212, 255, 0.6)'
        }}>
          Solar System
        </h1>
        <p style={{
          color: 'rgba(255, 255, 255, 0.8)',
          fontSize: '18px',
          margin: '5px 0 0 0'
        }}>
          Interactive 3D model of our solar system
        </p>
      </div>

      {/* Planet Quick Select */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '20px',
        background: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(0, 212, 255, 0.3)',
        borderRadius: '15px',
        padding: '15px'
      }}>
        <h4 style={{ 
          color: '#00d4ff', 
          margin: '0 0 10px 0',
          fontSize: '14px'
        }}>
          Quick Planet Info
        </h4>
        <div style={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          gap: '8px',
          maxWidth: '300px'
        }}>
          {Object.keys(planetData).map((planet) => (
            <button
              key={planet}
              onClick={() => handlePlanetClick(planet)}
              style={{
                background: selectedPlanet === planet ? 
                  'rgba(0, 212, 255, 0.3)' : 'rgba(255, 255, 255, 0.1)',
                border: selectedPlanet === planet ? 
                  '1px solid #00d4ff' : '1px solid rgba(255, 255, 255, 0.2)',
                color: selectedPlanet === planet ? '#00d4ff' : 'rgba(255, 255, 255, 0.8)',
                padding: '6px 12px',
                borderRadius: '15px',
                fontSize: '11px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              {planet}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SolarSystem;
