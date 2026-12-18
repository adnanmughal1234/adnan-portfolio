import React, { useEffect, useRef } from "react";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Clock,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  WebGLRenderer,
} from "three";
import { galaxy as settings } from "../../config";

/**
 * Lightweight animated star galaxy behind the hero.
 * Only renders while visible on screen and the tab is active, caps pixel ratio,
 * uses time-based rotation (same speed on 60/120Hz) and frees GPU memory on unmount.
 */
const GalaxyBackground = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let renderer;
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: false, powerPreference: "low-power" });
    } catch (err) {
      return undefined; // WebGL unavailable: the gradient background is enough.
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, settings.maxPixelRatio));
    renderer.domElement.className = "galaxy-canvas";
    mount.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(75, 1, 0.1, 100);
    camera.position.z = 1;

    const positions = new Float32Array(settings.starCount * 3);
    for (let i = 0; i < settings.starCount; i++) {
      const radius = Math.random() * 5;
      const angle = radius * 5 + Math.random() * 2;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 1.5;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new BufferAttribute(positions, 3));
    // Stars follow the theme's primary color.
    const primary = getComputedStyle(document.documentElement).getPropertyValue("--c-primary").trim();
    const material = new PointsMaterial({
      size: settings.size,
      color: primary || settings.color,
      opacity: settings.opacity,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    });
    const points = new Points(geometry, material);
    scene.add(points);

    const render = () => renderer.render(scene, camera);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      render();
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);

    const clock = new Clock(false);
    let frame = 0;
    let visible = true;

    const loop = () => {
      frame = requestAnimationFrame(loop);
      points.rotation.y += clock.getDelta() * settings.rotationSpeed;
      render();
    };
    const start = () => {
      if (frame || reducedMotion || !visible || document.hidden) return;
      clock.start();
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      clock.stop();
    };

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      visible ? start() : stop();
    });
    visibilityObserver.observe(mount);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    requestAnimationFrame(() => mount.classList.add("is-ready"));
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={mountRef} className="galaxy pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
  );
};

export default GalaxyBackground;
