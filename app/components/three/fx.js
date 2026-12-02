import * as THREE from "three";

/*
 * Shared looks for the 3D scenes. Glows here are shader light, not CSS
 * blur, so the page around them stays sharp. All blending is "normal"
 * (not additive) so the glow shows on the white light theme too.
 */

function canvasTexture(size, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  draw(canvas.getContext("2d"), size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Soft white radial falloff; tint it with a material colour. */
export function glowTexture() {
  return canvasTexture(128, (ctx, s) => {
    const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.25, "rgba(255,255,255,0.55)");
    g.addColorStop(0.6, "rgba(255,255,255,0.12)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  });
}

/** A crisp round dot, so point clouds read as dots instead of squares. */
export function dotTexture() {
  return canvasTexture(64, (ctx, s) => {
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(s / 2, s / 2, s / 2 - 2, 0, Math.PI * 2);
    ctx.fill();
  });
}

export function glowSprite(texture, color, opacity = 1) {
  const material = new THREE.SpriteMaterial({
    map: texture,
    color,
    transparent: true,
    opacity,
    depthWrite: false,
  });
  return new THREE.Sprite(material);
}

const fresnelVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

/** Solid sphere body that brightens into `rim` towards its edge. */
export function fresnelMaterial({ core, rim, power = 2.4, lift = 0.12, edge, edgeAmount = 0 }) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uCore: { value: core.clone() },
      uRim: { value: rim.clone() },
      uPower: { value: power },
      uLift: { value: lift },
      // Optional crisp line just inside the silhouette (0 = off).
      uEdge: { value: (edge ?? rim).clone() },
      uEdgeAmt: { value: edgeAmount },
    },
    vertexShader: fresnelVertex,
    fragmentShader: /* glsl */ `
      uniform vec3 uCore;
      uniform vec3 uRim;
      uniform float uPower;
      uniform float uLift;
      uniform vec3 uEdge;
      uniform float uEdgeAmt;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        float facing = clamp(dot(vNormal, vView), 0.0, 1.0);
        float fres = pow(1.0 - facing, uPower);
        // A little light from above gives the body some shape.
        float top = smoothstep(-0.2, 1.0, vNormal.y) * uLift;
        vec3 color = mix(uCore, uRim, clamp(fres + top * 0.35, 0.0, 1.0));
        // A thin band hugging the silhouette defines the sphere on light pages.
        float e = 1.0 - facing;
        float band = smoothstep(0.86, 0.95, e) * (1.0 - smoothstep(0.975, 1.0, e));
        color = mix(color, uEdge, band * uEdgeAmt);
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }
    `,
  });
}

/** Halo drawn on a slightly larger back-facing shell. */
export function atmosphereMaterial({ color, strength = 1, power = 3 }) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: color.clone() },
      uStrength: { value: strength },
      uPower: { value: power },
    },
    vertexShader: fresnelVertex,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uStrength;
      uniform float uPower;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        float facing = clamp(dot(vNormal, -vView), 0.0, 1.0);
        float a = pow(facing, uPower) * uStrength;
        gl_FragColor = vec4(uColor, clamp(a, 0.0, 1.0));
        #include <colorspace_fragment>
      }
    `,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
  });
}

/** A light that runs along a tube, leaving a fading tail. */
export function cometMaterial({ color, base = 0.18, length = 0.28 }) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: color.clone() },
      uTime: { value: 0 },
      uOffset: { value: 0 },
      uBase: { value: base },
      uLen: { value: length },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uTime;
      uniform float uOffset;
      uniform float uBase;
      uniform float uLen;
      varying vec2 vUv;
      void main() {
        float head = fract(uTime + uOffset) * (1.0 + uLen);
        float d = head - vUv.x;
        float tail = (d >= 0.0 && d < uLen) ? pow(1.0 - d / uLen, 1.6) : 0.0;
        gl_FragColor = vec4(uColor, max(uBase, tail));
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthWrite: false,
  });
}
