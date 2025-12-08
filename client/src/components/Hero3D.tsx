'use client';
import { useRef, useEffect, useCallback, useState } from 'react';
import * as THREE from 'three';

interface Hero3DProps {
  className?: string;
}

export default function Hero3D({ className = '' }: Hero3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [hasError, setHasError] = useState(false);
  const sceneRef = useRef<{
    renderer: THREE.WebGLRenderer | null;
    animationId: number | null;
    isAnimating: boolean;
    resizeHandler: (() => void) | null;
    mouseHandler: ((e: MouseEvent) => void) | null;
  }>({
    renderer: null,
    animationId: null,
    isAnimating: false,
    resizeHandler: null,
    mouseHandler: null,
  });

  const cleanup = useCallback(() => {
    const s = sceneRef.current;
    
    s.isAnimating = false;
    
    if (s.animationId !== null) {
      cancelAnimationFrame(s.animationId);
      s.animationId = null;
    }
    
    if (s.resizeHandler) {
      window.removeEventListener('resize', s.resizeHandler);
      s.resizeHandler = null;
    }
    
    if (s.mouseHandler && mountRef.current) {
      mountRef.current.removeEventListener('mousemove', s.mouseHandler);
      s.mouseHandler = null;
    }
    
    if (s.renderer) {
      try {
        s.renderer.dispose();
        s.renderer.forceContextLoss();
      } catch (e) {
        console.warn('WebGL cleanup warning:', e);
      }
      
      if (mountRef.current && s.renderer.domElement && mountRef.current.contains(s.renderer.domElement)) {
        mountRef.current.removeChild(s.renderer.domElement);
      }
      s.renderer = null;
    }
  }, []);

  useEffect(() => {
    cleanup();
    
    if (!mountRef.current) return;

    const container = mountRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    let renderer: THREE.WebGLRenderer;
    let geometry: THREE.BufferGeometry;
    let material: THREE.ShaderMaterial;
    let lineMaterial: THREE.LineBasicMaterial;
    let lineGeometries: THREE.BufferGeometry[] = [];
    
    try {
      const scene = new THREE.Scene();
      
      const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
      camera.position.z = 30;

      try {
        renderer = new THREE.WebGLRenderer({ 
          antialias: true, 
          alpha: true,
          powerPreference: 'high-performance',
          failIfMajorPerformanceCaveat: false
        });
      } catch (e) {
        console.warn('WebGL not available, showing fallback');
        setHasError(true);
        return;
      }
      
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);
      
      sceneRef.current.renderer = renderer;

      const particleCount = 800;
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      const sizes = new Float32Array(particleCount);
      const velocities = new Float32Array(particleCount * 3);

      const neonColors = [
        new THREE.Color('#ff00c8'),
        new THREE.Color('#00e5ff'),
        new THREE.Color('#a8ff00'),
      ];

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        
        positions[i3] = (Math.random() - 0.5) * 60;
        positions[i3 + 1] = (Math.random() - 0.5) * 60;
        positions[i3 + 2] = (Math.random() - 0.5) * 40;
        
        const color = neonColors[Math.floor(Math.random() * neonColors.length)];
        colors[i3] = color.r;
        colors[i3 + 1] = color.g;
        colors[i3 + 2] = color.b;
        
        sizes[i] = Math.random() * 2 + 0.5;
        
        velocities[i3] = (Math.random() - 0.5) * 0.02;
        velocities[i3 + 1] = (Math.random() - 0.5) * 0.02;
        velocities[i3 + 2] = (Math.random() - 0.5) * 0.01;
      }

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

      const vertexShader = `
        attribute float size;
        varying vec3 vColor;
        
        void main() {
          vColor = color;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * (300.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `;

      const fragmentShader = `
        varying vec3 vColor;
        
        void main() {
          float distanceToCenter = length(gl_PointCoord - vec2(0.5));
          if (distanceToCenter > 0.5) discard;
          
          float alpha = 1.0 - smoothstep(0.0, 0.5, distanceToCenter);
          float glow = exp(-distanceToCenter * 3.0);
          
          vec3 finalColor = vColor * (1.0 + glow * 0.5);
          gl_FragColor = vec4(finalColor, alpha * 0.8);
        }
      `;

      material = new THREE.ShaderMaterial({
        uniforms: {},
        vertexShader,
        fragmentShader,
        transparent: true,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const particles = new THREE.Points(geometry, material);
      scene.add(particles);

      const lineCount = 30;
      lineMaterial = new THREE.LineBasicMaterial({
        color: 0xff00c8,
        transparent: true,
        opacity: 0.15,
      });
      
      for (let i = 0; i < lineCount; i++) {
        const lineGeometry = new THREE.BufferGeometry();
        const linePoints = [];
        const startX = (Math.random() - 0.5) * 80;
        const startY = (Math.random() - 0.5) * 80;
        const startZ = (Math.random() - 0.5) * 30;
        
        for (let j = 0; j < 5; j++) {
          linePoints.push(
            startX + j * 3,
            startY + Math.sin(j * 0.5) * 2,
            startZ
          );
        }
        
        lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePoints, 3));
        lineGeometries.push(lineGeometry);
        const line = new THREE.Line(lineGeometry, lineMaterial);
        scene.add(line);
      }

      let time = 0;
      sceneRef.current.isAnimating = true;
      
      const animate = () => {
        if (!sceneRef.current.isAnimating) return;
        
        time += 0.005;
        
        const posAttr = geometry.getAttribute('position') as THREE.BufferAttribute;
        const posArray = posAttr.array as Float32Array;
        
        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3;
          
          posArray[i3] += velocities[i3] + Math.sin(time + i) * 0.01;
          posArray[i3 + 1] += velocities[i3 + 1] + Math.cos(time + i * 0.5) * 0.01;
          posArray[i3 + 2] += velocities[i3 + 2];
          
          if (Math.abs(posArray[i3]) > 35) velocities[i3] *= -1;
          if (Math.abs(posArray[i3 + 1]) > 35) velocities[i3 + 1] *= -1;
          if (Math.abs(posArray[i3 + 2]) > 25) velocities[i3 + 2] *= -1;
        }
        posAttr.needsUpdate = true;

        particles.rotation.y = time * 0.1 + mouseRef.current.x * 0.3;
        particles.rotation.x = mouseRef.current.y * 0.2;

        try {
          renderer.render(scene, camera);
        } catch (e) {
          console.warn('Render error:', e);
          sceneRef.current.isAnimating = false;
          return;
        }
        sceneRef.current.animationId = requestAnimationFrame(animate);
      };

      animate();

      const handleResize = () => {
        if (!container || !sceneRef.current.renderer) return;
        const newWidth = container.clientWidth;
        const newHeight = container.clientHeight;
        
        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
        sceneRef.current.renderer.setSize(newWidth, newHeight);
      };

      const handleMouseMove = (e: MouseEvent) => {
        if (!container) return;
        const rect = container.getBoundingClientRect();
        mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouseRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      };

      sceneRef.current.resizeHandler = handleResize;
      sceneRef.current.mouseHandler = handleMouseMove;
      
      window.addEventListener('resize', handleResize);
      container.addEventListener('mousemove', handleMouseMove);

      return () => {
        if (geometry) geometry.dispose();
        if (material) material.dispose();
        if (lineMaterial) lineMaterial.dispose();
        lineGeometries.forEach(g => g.dispose());
        cleanup();
      };
    } catch (err) {
      console.warn('Hero3D initialization error:', err);
      setHasError(true);
      return cleanup;
    }
  }, [cleanup]);

  if (hasError) {
    return (
      <div 
        className={`absolute inset-0 ${className}`}
        style={{ 
          zIndex: 0,
          background: 'radial-gradient(ellipse at center, rgba(255,0,200,0.1) 0%, transparent 70%)'
        }}
        data-testid="hero-3d-fallback"
      />
    );
  }

  return (
    <div 
      ref={mountRef} 
      className={`absolute inset-0 ${className}`}
      style={{ zIndex: 0 }}
      data-testid="hero-3d-scene"
    />
  );
}
