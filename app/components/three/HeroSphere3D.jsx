"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useMotionStill } from "@/app/components/patterns/MotionPreference";
import { readThemeColors } from "./themeColors";
import { createSceneLoop } from "./sceneLoop";
import { mountCanvas, useNear } from "./useNear";
import { atmosphereMaterial, dotTexture, fresnelMaterial, glowSprite, glowTexture } from "./fx";

const WHITE = new THREE.Color(1, 1, 1);

/*
 * The large primary sphere rising behind the hero headline, cut by the top
 * of the page so only its lower half shows. Its glow is shader light, so
 * the headline in front of it stays sharp.
 */
export default function HeroSphere3D({ className = "" }) {
  const wrapRef = useRef(null);
  const still = useMotionStill();
  const stillRef = useRef(still);
  const requestRef = useRef(() => {});
  const near = useNear(wrapRef);

  useEffect(() => {
    stillRef.current = still;
    requestRef.current();
  }, [still]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!near || !wrap) return undefined;
    // A new canvas per mount: a released context can never draw again.
    const canvas = mountCanvas(wrap);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      canvas.remove();
      return undefined; // No WebGL: the hero simply has no sphere.
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 0, 10);

    const rig = new THREE.Group();
    const spin = new THREE.Group();
    rig.add(spin);
    scene.add(rig);

    let colors = readThemeColors();
    const disposables = [];
    const keep = (thing) => {
      disposables.push(thing);
      return thing;
    };

    const glowTex = keep(glowTexture());
    const dotTex = keep(dotTexture());

    const coreMat = keep(fresnelMaterial({ core: colors.pearl, rim: colors.rim, power: 3.2 }));
    const haloMat = keep(atmosphereMaterial({ color: colors.primary, strength: 0.7, power: 2.4 }));
    const dotMat = keep(
      new THREE.PointsMaterial({
        color: colors.primary,
        map: dotTex,
        size: 0.028,
        transparent: true,
        alphaTest: 0.4,
        opacity: 0.55,
        depthWrite: false,
      }),
    );
    const ringMat = keep(new THREE.MeshBasicMaterial({ color: colors.primary, transparent: true, opacity: 0.5 }));
    const satMat = keep(new THREE.MeshBasicMaterial({ color: colors.primary }));

    const core = new THREE.Mesh(keep(new THREE.SphereGeometry(1, 96, 64)), coreMat);
    rig.add(core);
    const halo = new THREE.Mesh(keep(new THREE.SphereGeometry(1.28, 64, 48)), haloMat);
    rig.add(halo);

    // A turning skin of dots so the sphere reads as a solid object in motion.
    const count = 4200;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const pts = [];
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      pts.push(Math.cos(t) * r * 1.004, y * 1.004, Math.sin(t) * r * 1.004);
    }
    const dotGeo = keep(new THREE.BufferGeometry());
    dotGeo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    spin.add(new THREE.Points(dotGeo, dotMat));

    // One tilted orbit with a satellite of light on it.
    const orbit = new THREE.Group();
    orbit.rotation.set(1.22, 0, -0.32);
    rig.add(orbit);
    const ring = new THREE.Mesh(keep(new THREE.TorusGeometry(1.42, 0.0035, 8, 240)), ringMat);
    orbit.add(ring);
    const satellite = new THREE.Group();
    satellite.add(new THREE.Mesh(keep(new THREE.SphereGeometry(0.03, 16, 12)), satMat));
    const satGlow = glowSprite(glowTex, colors.primary, 0.9);
    keep(satGlow.material);
    satGlow.scale.setScalar(0.32);
    satellite.add(satGlow);
    orbit.add(satellite);

    const pointer = { x: 0, y: 0 };
    const tilt = { x: 0, y: 0 };
    let clock = 0;
    let last = performance.now();
    let radius = 3;
    let topY = 2.6;

    function applyTheme() {
      colors = readThemeColors();
      const u = coreMat.uniforms;
      if (colors.dark) {
        // Dark: a black eclipse with a bright green rim.
        u.uCore.value.copy(colors.pearl);
        u.uRim.value.copy(colors.rim);
        u.uPower.value = 3.2;
        u.uEdgeAmt.value = 0;
        haloMat.uniforms.uStrength.value = 0.95;
        haloMat.uniforms.uPower.value = 2.4;
        // Pale mint dots: plain primary vanished into the green rim.
        dotMat.color.copy(colors.primary).lerp(WHITE, 0.62);
        dotMat.opacity = 0.85;
        ringMat.opacity = 0.5;
      } else {
        // Light: a mint body deepening into a saturated rim, a crisp darker
        // edge line so it reads as solid on white, and a fuller halo.
        u.uCore.value.copy(colors.background).lerp(colors.primary, 0.1);
        u.uRim.value.copy(colors.primary);
        u.uPower.value = 1.7;
        u.uEdge.value.copy(colors.primary).lerp(colors.ink, 0.32);
        u.uEdgeAmt.value = 0.9;
        haloMat.uniforms.uStrength.value = 0.85;
        haloMat.uniforms.uPower.value = 1.9;
        dotMat.color.copy(colors.primary).lerp(colors.ink, 0.22);
        dotMat.opacity = 0.7;
        ringMat.opacity = 0.75;
      }
      haloMat.uniforms.uColor.value.copy(colors.primary);
      ringMat.color.copy(colors.primary);
      satMat.color.copy(colors.primary);
      satGlow.material.color.copy(colors.primary);
    }
    applyTheme();

    const loop = createSceneLoop({
      renderer,
      element: wrap,
      isStill: () => stillRef.current,
      onResize() {
        const rect = wrap.getBoundingClientRect();
        const width = Math.max(1, rect.width);
        const height = Math.max(1, rect.height);
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        // Fit: the sphere's centre sits on the top edge; its lower half fills the frame.
        const viewH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
        const viewW = viewH * camera.aspect;
        topY = viewH / 2;
        radius = Math.min(viewW * 0.46, viewH * 0.9);
        rig.scale.setScalar(radius);
      },
      onTheme: applyTheme,
      frame(now) {
        const isStill = stillRef.current;
        const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
        last = now;
        if (!isStill) clock += dt;

        tilt.x += (pointer.x * 0.12 - tilt.x) * 0.05;
        tilt.y += (pointer.y * 0.06 - tilt.y) * 0.05;
        rig.position.set(tilt.x * radius * 0.1, topY + tilt.y * radius * 0.05, 0);
        spin.rotation.y = clock * 0.06;
        spin.rotation.x = 0.35;

        const a = clock * 0.35;
        satellite.position.set(Math.cos(a) * 1.42, Math.sin(a) * 1.42, 0);
        satGlow.material.opacity = 0.75 + Math.sin(clock * 2.2) * 0.2;

        renderer.render(scene, camera);
        return false;
      },
    });
    requestRef.current = loop.request;

    const onMove = (event) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
      loop.request();
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      requestRef.current = () => {};
      window.removeEventListener("pointermove", onMove);
      loop.stop();
      disposables.forEach((item) => item.dispose?.());
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, [near]);

  return (
    <div ref={wrapRef} aria-hidden="true" className={className}>
    </div>
  );
}
