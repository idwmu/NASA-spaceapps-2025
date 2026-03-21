import React, { useRef, useState } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';

// Earth component with rotation
function Earth() {
  const earthRef = useRef();
  const cloudsRef = useRef();
  
  // Load textures
  const earthTexture = useLoader(THREE.TextureLoader, 'https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg');
  const normalTexture = useLoader(THREE.TextureLoader, 'https://threejs.org/examples/textures/planets/earth_normal_2048.jpg');
  const specularTexture = useLoader(THREE.TextureLoader, 'https://threejs.org/examples/textures/planets/earth_specular_2048.jpg');
  const cloudsTexture = useLoader(THREE.TextureLoader, 'https://threejs.org/examples/textures/planets/earth_clouds_1024.png');

  // Rotate the Earth
  useFrame(() => {
    if (earthRef.current) {
      earthRef.current.rotation.y += 0.002;
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += 0.003;
    }
  });

  return (
    <group>
      {/* Earth */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshPhongMaterial
          map={earthTexture}
          normalMap={normalTexture}
          specularMap={specularTexture}
          shininess={100}
        />
      </mesh>
      
      {/* Clouds */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[2.01, 64, 64]} />
        <meshPhongMaterial
          map={cloudsTexture}
          transparent={true}
          opacity={0.4}
        />
      </mesh>
      
      {/* Atmosphere glow */}
      <mesh>
        <sphereGeometry args={[2.1, 64, 64]} />
        <meshBasicMaterial
          color={0x93cfef}
          transparent={true}
          opacity={0.1}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}

// Satellite component
function Satellite({ position, color = 0xff0000 }) {
  const satelliteRef = useRef();
  
  useFrame((state) => {
    if (satelliteRef.current) {
      const time = state.clock.getElapsedTime();
      satelliteRef.current.position.x = position[0] * Math.cos(time * 0.5);
      satelliteRef.current.position.z = position[2] * Math.sin(time * 0.5);
      satelliteRef.current.position.y = position[1];
    }
  });

  return (
    <mesh ref={satelliteRef}>
      <boxGeometry args={[0.05, 0.05, 0.1]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

const EarthView = () => {
  const [showInfo, setShowInfo] = useState(true);
  const [selectedInfo, setSelectedInfo] = useState('earth');

  const infoData = {
    earth: {
      title: "Earth - Our Blue Planet",
      facts: [
        "Earth is the third planet from the Sun",
        "It's the only known planet with life",
        "71% of Earth's surface is covered by water",
        "Earth has one natural satellite: the Moon",
        "The atmosphere is 78% nitrogen and 21% oxygen"
      ]
    },
    satellites: {
      title: "Satellites & Space Stations", 
      facts: [
        "Over 2,000 active satellites orbit Earth",
        "The ISS orbits at ~408 km altitude",
        "GPS requires at least 24 satellites",
        "Weather satellites help predict storms",
        "Communication satellites enable global internet"
      ]
    },
    atmosphere: {
      title: "Earth's Atmosphere",
      facts: [
        "The atmosphere extends up to 10,000 km",
        "The troposphere contains 75% of atmospheric mass",
        "The ozone layer protects us from UV radiation",
        "Aurora occur in the thermosphere",
        "Atmospheric pressure decreases with altitude"
      ]
    }
  };

  return (
    <div style={{ 
      width: '100%', 
      height: '100vh', 
      position: 'relative',
      background: 'radial-gradient(ellipse at center, #0d1b2a 0%, #000000 100%)'
    }}>
      {/* 3D Scene */}
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        style={{ background: 'transparent' }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.1} />
        <directionalLight
          position={[5, 3, 5]}
          intensity={1}
          color={0xffffff}
          castShadow
        />
        <pointLight position={[10, 10, 10]} intensity={0.5} color={0xffffff} />
        
        {/* Stars background */}
        <Stars 
          radius={300} 
          depth={60} 
          count={20000} 
          factor={7} 
          saturation={0} 
          fade={true}
        />
        
        {/* Earth */}
        <Earth />
        
        {/* Satellites */}
        <Satellite position={[3, 0, 0]} color={0x00ff00} />
        <Satellite position={[0, 2.5, 2.5]} color={0x0088ff} />
        <Satellite position={[-2.5, 1, -2]} color={0xff8800} />
        <Satellite position={[2, -2, 1.5]} color={0xff0088} />
        
        {/* Controls */}
        <OrbitControls
          enableZoom={true}
          enablePan={true}
          enableRotate={true}
          minDistance={3}
          maxDistance={15}
          autoRotate={false}
        />
      </Canvas>

      {/* Info Panel */}
      {showInfo && (
        <div style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          background: 'rgba(0, 0, 0, 0.8)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(0, 212, 255, 0.3)',
          borderRadius: '15px',
          padding: '20px',
          maxWidth: '350px',
          color: 'white'
        }}>
          <h2 style={{ 
            color: '#00d4ff', 
            marginTop: 0, 
            fontSize: '20px',
            marginBottom: '15px'
          }}>
            {infoData[selectedInfo].title}
          </h2>
          
          <ul style={{ 
            paddingLeft: '20px', 
            margin: 0,
            lineHeight: '1.6'
          }}>
            {infoData[selectedInfo].facts.map((fact, index) => (
              <li key={index} style={{ 
                marginBottom: '8px',
                fontSize: '14px',
                color: 'rgba(255, 255, 255, 0.9)'
              }}>
                {fact}
              </li>
            ))}
          </ul>

          {/* Info tabs */}
          <div style={{ 
            display: 'flex', 
            gap: '10px', 
            marginTop: '20px',
            flexWrap: 'wrap'
          }}>
            {Object.keys(infoData).map((key) => (
              <button
                key={key}
                onClick={() => setSelectedInfo(key)}
                style={{
                  background: selectedInfo === key ? 
                    'rgba(0, 212, 255, 0.3)' : 'rgba(255, 255, 255, 0.1)',
                  border: selectedInfo === key ? 
                    '1px solid #00d4ff' : '1px solid rgba(255, 255, 255, 0.2)',
                  color: selectedInfo === key ? '#00d4ff' : 'rgba(255, 255, 255, 0.8)',
                  padding: '8px 12px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  cursor: 'pointer',
                  textTransform: 'capitalize',
                  transition: 'all 0.3s ease'
                }}
              >
                {key}
              </button>
            ))}
          </div>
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
        padding: '15px',
        color: 'white'
      }}>
        <h3 style={{ 
          color: '#00d4ff', 
          marginTop: 0, 
          fontSize: '16px',
          marginBottom: '10px'
        }}>
          Controls
        </h3>
        <div style={{ fontSize: '12px', lineHeight: '1.5' }}>
          <p style={{ margin: '5px 0' }}>Left click + drag to rotate</p>
          <p style={{ margin: '5px 0' }}>Scroll to zoom in/out</p>
          <p style={{ margin: '5px 0' }}>Right click + drag to pan</p>
        </div>
        
        <button
          onClick={() => setShowInfo(!showInfo)}
          style={{
            background: showInfo ? 'rgba(0, 212, 255, 0.3)' : 'rgba(255, 255, 255, 0.1)',
            border: '1px solid #00d4ff',
            color: '#00d4ff',
            padding: '8px 16px',
            borderRadius: '20px',
            fontSize: '12px',
            cursor: 'pointer',
            marginTop: '10px',
            width: '100%',
            transition: 'all 0.3s ease'
          }}
        >
          {showInfo ? 'Hide Info' : 'Show Info'}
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
          fontSize: '32px',
          fontWeight: '700',
          margin: 0,
          textShadow: '0 0 20px rgba(0, 212, 255, 0.5)'
        }}>
          Earth 3D
        </h1>
        <p style={{
          color: 'rgba(255, 255, 255, 0.8)',
          fontSize: '16px',
          margin: '5px 0 0 0'
        }}>
          Interactive 3D model of our planet
        </p>
      </div>
    </div>
  );
};

export default EarthView;
