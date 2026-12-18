import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { earth as settings } from "../../config";

const Earth = () => {
  const { scene } = useGLTF(settings.modelPath);
  return <primitive object={scene} scale={settings.scale} />;
};

/**
 * Rotating 3D earth. Loaded lazily (see Contact) and paused while off screen.
 */
const EarthCanvas = ({ active = true }) => (
  <Canvas
    frameloop={active ? "always" : "never"}
    dpr={[1, settings.maxPixelRatio]}
    gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
    camera={settings.camera}
    style={{ width: "100%", height: "100%" }}
  >
    <ambientLight intensity={0.6} color="#06b6d4" />
    <directionalLight position={[5, 5, 5]} intensity={1} color="#e5f3ff" />
    <pointLight position={[-6, 2, -4]} intensity={0.8} color="#2563eb" />
    <OrbitControls
      autoRotate
      autoRotateSpeed={settings.autoRotateSpeed}
      enableZoom={false}
      enablePan={false}
      maxPolarAngle={Math.PI / 2}
      minPolarAngle={Math.PI / 2}
    />
    <Suspense fallback={null}>
      <Earth />
    </Suspense>
  </Canvas>
);

export default EarthCanvas;
