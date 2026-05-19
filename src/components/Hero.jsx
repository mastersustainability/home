import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Float, Environment, useTexture, Grid, Sparkles } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import './Hero.css';

// Realistic Cinematic Earth
const RealisticEarth = () => {
  const earthRef = useRef();
  const groupRef = useRef();
  const earthTexture = useTexture('/earth.jpg');
  
  useFrame(({ clock, pointer }) => {
    if (earthRef.current && groupRef.current) {
      const t = clock.getElapsedTime();
      
      // Ultra-slow core rotation
      earthRef.current.rotation.y = t * 0.01;
      earthRef.current.rotation.x = 0.2;
      
      // Pointer dictates the explicit rotation target of the entire globe group
      // Moving mouse across full screen width will slowly rotate globe 180 degrees
      const targetX = (pointer.x * Math.PI);
      const targetY = (pointer.y * Math.PI * 0.15); // Slight vertical tilt
      
      // Interpolate very slowly for a premium heavy feel
      groupRef.current.rotation.y += 0.015 * (targetX - groupRef.current.rotation.y);
      groupRef.current.rotation.x += 0.015 * (targetY - groupRef.current.rotation.x);
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
      <group ref={groupRef} position={[4.5, 0, -2]}>
        
        {/* Core Textured Earth with realistic PBR material */}
        <Sphere ref={earthRef} args={[3, 64, 64]}>
          <meshStandardMaterial 
            map={earthTexture}
            roughness={0.65}
            metalness={0.15}
            color="#ffffff"
          />
        </Sphere>
      </group>
    </Float>
  );
};

// Magnetic Button Wrapper
const MagneticButton = ({ children, className }) => {
  const ref = useRef(null);
  
  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) * 0.3;
    const y = (e.clientY - top - height / 2) * 0.3;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = `translate(0px, 0px)`;
  };

  return (
    <div 
      className="magnetic-wrapper"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      ref={ref}
    >
      <button className={className}>{children}</button>
    </div>
  );
};

const Hero = () => {
  // Stagger Animations for Typography
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="hero-container" id="home">
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <fog attach="fog" args={['#F7FAF7', 6, 25]} />
          
          {/* Subtle architectural floor grid to add depth without clutter */}
          <Grid 
            position={[0, -4, -5]} 
            args={[40, 40]} 
            cellSize={1} 
            cellThickness={0.5} 
            cellColor="#1E422D" 
            sectionSize={4} 
            sectionThickness={1} 
            sectionColor="#163323" 
            fadeDistance={20} 
            fadeStrength={1.5}
            transparent
            opacity={0.06}
          />
          
          <Environment preset="city" />
          
          {/* Enhanced Cinematic Editorial Lighting */}
          <ambientLight intensity={0.3} color="#ffffff" />
          <directionalLight position={[-10, 10, 5]} intensity={1.5} color="#ffffff" castShadow />
          <directionalLight position={[10, -5, -10]} intensity={0.8} color="#e8f5e9" />
          
          {/* Dramatic Rim Light from back left to separate dark side of Earth */}
          <spotLight position={[-8, 0, -5]} intensity={15} color="#ffffff" distance={20} angle={0.8} penumbra={1} />
          
          {/* Soft radial backlighting behind Earth */}
          <pointLight position={[2, 0, -6]} intensity={2} color="#ffffff" distance={20} />
          
          <Suspense fallback={null}>
            <RealisticEarth />
          </Suspense>

          {/* Premium Bokeh Depth (Out of focus slow floating elements) */}
          <Sparkles count={40} scale={[20, 15, 10]} position={[0, 0, 2]} size={40} speed={0.1} opacity={0.04} color="#1E422D" />
          <Sparkles count={30} scale={[20, 15, 10]} position={[0, 0, -2]} size={80} speed={0.05} opacity={0.03} color="#ffffff" />
        </Canvas>
      </div>
      
      <div className="hero-content">
        <motion.div
          className="hero-text-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="hero-label">
            SUSTAINABILITY • INNOVATION • FUTURE
          </motion.div>
          <motion.h1 variants={itemVariants} className="hero-title">
            Lead Through<br />
            <span className="text-gradient">Crisis.</span>
          </motion.h1>
          <motion.h2 variants={itemVariants} className="hero-subtitle">
            Master Sustainability.
          </motion.h2>
          <motion.div variants={itemVariants} className="hero-actions">
            <MagneticButton className="btn-premium btn-glow">Register Now</MagneticButton>
            <MagneticButton className="btn-secondary">Explore Vision</MagneticButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
