"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useMotionStill } from "@/app/components/patterns/MotionPreference";
import { readThemeColors } from "./themeColors";
import { createSceneLoop } from "./sceneLoop";
import { mountCanvas, useNear } from "./useNear";
import { atmosphereMaterial, cometMaterial, dotTexture, fresnelMaterial, glowSprite, glowTexture } from "./fx";

/*
 * A dotted globe with routes leaving Pakistan: "based here, working remotely".
 * The routes are illustrative and unlabelled on purpose; only Pakistan is named.
 */
const HOME = { lat: 30.4, lon: 69.3 };
const ROUTES = [
  { lat: 51.5, lon: -0.1 },
  { lat: 25.2, lon: 55.3 },
  { lat: 40.7, lon: -74.0 },
  { lat: -33.9, lon: 151.2 },
  { lat: 1.35, lon: 103.8 },
  { lat: 52.5, lon: 13.4 },
];
const R = 1;

function toVec(lat, lon, radius = R) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

/** Great-circle arc lifted off the surface, as a smooth curve. */
function arc(from, to) {
  const a = toVec(from.lat, from.lon).normalize();
  const b = toVec(to.lat, to.lon).normalize();
  const angle = a.angleTo(b);
  const lift = 0.05 + angle * 0.07;
  const points = [];
  for (let i = 0; i <= 48; i++) {
    const t = i / 48;
    // Rotate a towards b along the great circle, raised in the middle.
    const q = new THREE.Quaternion().setFromUnitVectors(a, b);
    const r = new THREE.Quaternion().slerp(q, t);
    const p = a.clone().applyQuaternion(r);
    points.push(p.multiplyScalar(R + Math.sin(Math.PI * t) * lift));
  }
  return new THREE.CatmullRomCurve3(points);
}

export default function Globe3D({ className = "" }) {
  const wrapRef = useRef(null);
  const labelRef = useRef(null);
  const still = useMotionStill();
  const stillRef = useRef(still);
  const requestRef = useRef(() => {});
  const [failed, setFailed] = useState(false);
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
      // No WebGL: fall back on the next frame rather than inside the effect.
      const id = requestAnimationFrame(() => setFailed(true));
      return () => cancelAnimationFrame(id);
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
    camera.position.set(0, 0, 5.2);

    const tilt = new THREE.Group();
    const globe = new THREE.Group();
    tilt.add(globe);
    scene.add(tilt);

    let colors = readThemeColors();
    const disposables = [];
    const keep = (thing) => {
      disposables.push(thing);
      return thing;
    };

    const dotTex = keep(dotTexture());
    const glowTex = keep(glowTexture());
    const mat = {
      sphere: keep(fresnelMaterial({ core: colors.pearl, rim: colors.rim, power: 2.8 })),
      halo: keep(atmosphereMaterial({ color: colors.primary, strength: 0.75, power: 2.6 })),
      dots: keep(
        new THREE.PointsMaterial({
          color: colors.pins,
          size: 3,
          sizeAttenuation: false,
          map: dotTex,
          transparent: true,
          alphaTest: 0.4,
        }),
      ),
      grid: keep(new THREE.LineBasicMaterial({ color: colors.trace })),
      route: keep(new THREE.MeshBasicMaterial({ color: colors.primary })),
      accent: keep(new THREE.MeshBasicMaterial({ color: colors.primary })),
      ring: keep(new THREE.LineBasicMaterial({ color: colors.primary, transparent: true })),
    };

    // Solid body hides the far side, so only the near face reads.
    globe.add(new THREE.Mesh(keep(new THREE.SphereGeometry(R * 0.995, 64, 48)), mat.sphere));
    // Atmosphere: sits in the tilt group so it never turns with the globe.
    tilt.add(new THREE.Mesh(keep(new THREE.SphereGeometry(R * 1.2, 64, 48)), mat.halo));

    // Evenly spread surface dots (Fibonacci sphere).
    const count = 2400;
    const dots = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const t = golden * i;
      dots.push(Math.cos(t) * radius * R * 1.002, y * R * 1.002, Math.sin(t) * radius * R * 1.002);
    }
    const dotGeo = keep(new THREE.BufferGeometry());
    dotGeo.setAttribute("position", new THREE.Float32BufferAttribute(dots, 3));
    globe.add(new THREE.Points(dotGeo, mat.dots));

    // Latitude and longitude lines.
    const ringPoints = (fn) => {
      const pts = [];
      for (let i = 0; i <= 96; i++) pts.push(fn((i / 96) * Math.PI * 2));
      return keep(new THREE.BufferGeometry().setFromPoints(pts));
    };
    for (let lat = -60; lat <= 60; lat += 30) {
      const y = Math.sin(THREE.MathUtils.degToRad(lat)) * R * 1.003;
      const r = Math.cos(THREE.MathUtils.degToRad(lat)) * R * 1.003;
      globe.add(new THREE.Line(ringPoints((a) => new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r)), mat.grid));
    }
    for (let lon = 0; lon < 180; lon += 30) {
      const rot = THREE.MathUtils.degToRad(lon);
      globe.add(
        new THREE.Line(
          ringPoints((a) =>
            new THREE.Vector3(Math.cos(a) * Math.cos(rot), Math.sin(a), Math.cos(a) * Math.sin(rot)).multiplyScalar(R * 1.003),
          ),
          mat.grid,
        ),
      );
    }

    // Routes out of Pakistan, each with a pulse travelling outwards.
    const pulseGeo = keep(new THREE.SphereGeometry(0.022, 12, 10));
    const endGeo = keep(new THREE.SphereGeometry(0.018, 12, 10));
    const routes = ROUTES.map((to, i) => {
      const curve = arc(HOME, to);
      const comet = keep(cometMaterial({ color: colors.primary, base: 0.2, length: 0.4 }));
      comet.uniforms.uOffset.value = i / ROUTES.length;
      globe.add(new THREE.Mesh(keep(new THREE.TubeGeometry(curve, 96, 0.009, 8, false)), comet));
      const end = new THREE.Mesh(endGeo, mat.accent);
      end.position.copy(toVec(to.lat, to.lon, R * 1.004));
      globe.add(end);
      const pulse = new THREE.Mesh(pulseGeo, mat.accent);
      globe.add(pulse);
      pulse.visible = false;
      return { curve, pulse, comet, offset: i / ROUTES.length };
    });

    // The Pakistan pin and its ping.
    const home = toVec(HOME.lat, HOME.lon, R * 1.004);
    const pin = new THREE.Mesh(keep(new THREE.SphereGeometry(0.035, 16, 12)), mat.accent);
    pin.position.copy(home);
    globe.add(pin);
    const pinGlow = glowSprite(glowTex, colors.primary, 0.9);
    keep(pinGlow.material);
    pinGlow.scale.setScalar(0.32);
    pinGlow.position.copy(home);
    globe.add(pinGlow);
    const circle = [];
    for (let i = 0; i <= 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      circle.push(new THREE.Vector3(Math.cos(a) * 0.07, Math.sin(a) * 0.07, 0));
    }
    const ping = new THREE.Line(keep(new THREE.BufferGeometry().setFromPoints(circle)), mat.ring);
    ping.position.copy(home);
    ping.lookAt(home.clone().multiplyScalar(2));
    globe.add(ping);

    // Face Pakistan towards the viewer, tilted so the north is a little closer.
    const facing = Math.atan2(home.x, home.z);
    tilt.rotation.x = 0.42;

    let width = 1;
    let height = 1;
    let clock = 0;
    let last = performance.now();
    const tmp = new THREE.Vector3();

    const loop = createSceneLoop({
      renderer,
      element: wrap,
      isStill: () => stillRef.current,
      onResize() {
        const rect = wrap.getBoundingClientRect();
        width = Math.max(1, rect.width);
        height = Math.max(1, rect.height);
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      },
      onTheme() {
        colors = readThemeColors();
        mat.sphere.uniforms.uCore.value.copy(colors.pearl);
        mat.sphere.uniforms.uRim.value.copy(colors.rim);
        mat.halo.uniforms.uColor.value.copy(colors.primary);
        routes.forEach((r) => r.comet.uniforms.uColor.value.copy(colors.primary));
        pinGlow.material.color.copy(colors.primary);
        mat.dots.color.copy(colors.pins);
        mat.grid.color.copy(colors.trace);
        mat.route.color.copy(colors.primary);
        mat.accent.color.copy(colors.primary);
        mat.ring.color.copy(colors.primary);
      },
      frame(now) {
        const isStill = stillRef.current;
        const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
        last = now;
        if (!isStill) clock += dt;

        globe.rotation.y = -facing + Math.sin(clock * 0.22) * 0.55;
        for (const r of routes) r.comet.uniforms.uTime.value = clock * 0.32;
        const p = (clock / 2.2) % 1;
        ping.scale.setScalar(1 + p * 1.8);
        mat.ring.opacity = isStill ? 0.6 : 1 - p;

        renderer.render(scene, camera);

        if (labelRef.current) {
          tmp.copy(home);
          pin.parent.localToWorld(tmp).project(camera);
          const x = (tmp.x * 0.5 + 0.5) * width;
          const y = (-tmp.y * 0.5 + 0.5) * height;
          labelRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(14px, -130%)`;
        }
        return false;
      },
    });
    requestRef.current = loop.request;

    return () => {
      requestRef.current = () => {};
      loop.stop();
      disposables.forEach((item) => item.dispose?.());
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, [near]);

  if (failed) return null;

  return (
    <div ref={wrapRef} className={`relative mx-auto aspect-square w-full max-w-md ${className}`}>
      <span
        ref={labelRef}
        className="absolute left-0 top-0 inline-flex items-center gap-1.5 rounded-full bg-foreground px-3 py-1 text-xs font-semibold text-background"
      >
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary" />
        Pakistan
      </span>
    </div>
  );
}
