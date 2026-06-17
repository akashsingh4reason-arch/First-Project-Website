import { useEffect, useRef } from "react";

const VERTEX_SHADER = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_speed;
uniform vec2 u_mouse;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

vec3 starfield(vec2 uv, float t, float speed) {
  vec3 col = vec3(0.0);
  float n = noise(uv * 3.0 + t * 0.1);

  float nebula = noise(uv * 2.0 + vec2(t * 0.05, t * 0.03)) * noise(uv * 5.0 - t * 0.02);
  nebula = pow(nebula, 2.0) * 0.3;
  col += vec3(0.05, 0.02, 0.1) * nebula * (1.0 - speed);

  float layers = 4.0;
  for (float i = 0.0; i < 4.0; i++) {
    float layerDepth = (i + 1.0) / layers;
    float fi = floor(i);
    vec2 starUV = uv * (1.0 + fi * 0.5);
    starUV += vec2(sin(t * 0.1 + fi * 3.0) * 0.1, cos(t * 0.08 + fi * 2.0) * 0.1);

    vec2 cellId = floor(starUV * 30.0);
    vec2 cellUv = fract(starUV * 30.0) - 0.5;

    float rnd = hash(cellId + fi * 100.0);
    if (rnd < 0.7) continue;

    float rnd2 = hash(cellId + fi * 100.0 + 50.0);
    vec2 starPos = cellUv + (rnd2 - 0.5) * 0.3;

    float blink = sin(t * (0.5 + rnd * 2.0) + rnd * 6.28) * 0.5 + 0.5;
    float dist = length(starPos);
    float size = 0.02 + rnd * 0.03;
    float star = smoothstep(size, size * 0.1, dist) * (0.5 + blink * 0.5);
    star *= layerDepth * layerDepth;

    vec3 starColor = vec3(0.8 + rnd * 0.2, 0.8 + rnd2 * 0.2, 1.0);
    starColor = mix(starColor, vec3(1.0, 0.9, 0.7), hash(cellId + 200.0));
    col += starColor * star * 0.8;
  }
  return col;
}

vec3 warpStars(vec2 uv, float t, float speed) {
  vec3 col = vec3(0.0);
  float layers = 3.0;
  float radial = length(uv);

  for (float i = 0.0; i < 3.0; i++) {
    float layerSpeed = speed * (2.0 + i * 1.5);
    vec2 warpUV = uv;

    float angle = atan(warpUV.y, warpUV.x);
    float len = length(warpUV);
    warpUV = vec2(cos(angle), sin(angle)) * log(len + 1.0) * 5.0;

    warpUV += t * layerSpeed * 0.3;
    warpUV *= 8.0 + i * 4.0;

    vec2 cellId = floor(warpUV);
    vec2 cellUv = fract(warpUV) - 0.5;

    float rnd = hash(cellId + i * 77.0);
    if (rnd < 0.4) continue;

    float rnd2 = hash(cellId + i * 77.0 + 33.0);
    vec2 starPos = cellUv + (rnd2 - 0.5) * 0.5;

    float d = length(starPos);
    float trailLen = 0.1 + speed * 0.3;

    float starAngle = atan(starPos.y, starPos.x);
    float r = length(starPos);
    float warpFactor = log(radial + 1.0) * 2.0;
    float streak = smoothstep(trailLen, 0.0, r) * (0.5 + 0.5 * sin(starAngle * 3.0 + t * 2.0)) * warpFactor;

    vec3 streakColor = vec3(0.7 + rnd * 0.3, 0.8 + rnd2 * 0.2, 1.0);
    streakColor = mix(streakColor, vec3(0.5, 0.8, 1.0), speed);
    streak *= smoothstep(0.8, 0.1, radial) * layerSpeed * 0.3;
    col += streakColor * streak * 0.5;
  }
  return col;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - u_res * 0.5) / min(u_res.x, u_res.y);
  uv -= (u_mouse - 0.5) * 0.5;

  float t = u_time * u_speed;
  float speed = u_speed;
  float radial = length(uv);

  vec3 bg = starfield(uv, t, speed) * (1.0 - smoothstep(0.0, 0.8, speed));
  vec3 warp = warpStars(uv, t, speed) * smoothstep(0.0, 0.3, speed);

  vec3 col = vec3(0.0);
  col += bg + warp;

  if (speed > 0.1) {
    float vignette = 1.0 - smoothstep(0.3, 1.2, radial);
    float hueShift = t * 0.2 + radial * 3.0;
    vec3 colorShift = vec3(sin(hueShift) * 0.5 + 0.5, sin(hueShift + 2.09) * 0.5 + 0.5, sin(hueShift + 4.18) * 0.5 + 0.5);
    col += colorShift * vignette * speed * 0.3;

    float centerGlow = exp(-radial * radial * 8.0);
    col += vec3(0.3, 0.1, 0.5) * centerGlow * speed;
  }

  col += vec3(0.05, 0.05, 0.15) * speed;
  col *= 1.0 - smoothstep(0.5, 1.5, radial);
  col = clamp(col, 0.0, 1.0);
  col = col / (col + vec3(0.8)) * 1.3;

  gl_FragColor = vec4(col, 1.0);
}
`;

export default function WarpStarfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const speedRef = useRef({ current: 1.0, target: 1.0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      preserveDrawingBuffer: false,
    });
    if (!gl) return;

    gl.clearColor(0.05, 0.05, 0.05, 1.0);

    // Compile shaders
    function compileShader(src: string, type: number) {
      const shader = gl!.createShader(type)!;
      gl!.shaderSource(shader, src);
      gl!.compileShader(shader);
      return shader;
    }

    const vs = compileShader(VERTEX_SHADER, gl.VERTEX_SHADER);
    const fs = compileShader(FRAGMENT_SHADER, gl.FRAGMENT_SHADER);

    const program = gl.createProgram()!;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    // Fullscreen quad
    const vertices = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    // Uniforms
    const uTime = gl.getUniformLocation(program, "u_time");
    const uRes = gl.getUniformLocation(program, "u_res");
    const uSpeed = gl.getUniformLocation(program, "u_speed");
    const uMouse = gl.getUniformLocation(program, "u_mouse");

    function resize() {
      const dpr = Math.min(window.devicePixelRatio, 1.5);
      canvas!.width = canvas!.offsetWidth * dpr;
      canvas!.height = canvas!.offsetHeight * dpr;
      gl!.viewport(0, 0, canvas!.width, canvas!.height);
      gl!.uniform2f(uRes, canvas!.width, canvas!.height);
    }

    resize();
    window.addEventListener("resize", resize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX / window.innerWidth;
      mouseRef.current.y = 1.0 - e.clientY / window.innerHeight;
    };

    const handleMouseDown = () => {
      speedRef.current.target = 15.0;
    };

    const handleMouseUp = () => {
      speedRef.current.target = 1.0;
    };

    window.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    function render() {
      const time = performance.now() * 0.001;
      speedRef.current.current += (speedRef.current.target - speedRef.current.current) * 0.02;

      gl!.uniform1f(uTime, time);
      gl!.uniform1f(uSpeed, speedRef.current.current);
      gl!.uniform2f(uMouse, mouseRef.current.x, mouseRef.current.y);

      gl!.drawArrays(gl!.TRIANGLES, 0, 6);
      rafRef.current = requestAnimationFrame(render);
    }

    rafRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
      }}
    />
  );
}
