'use client';
import { useEffect, useRef } from 'react';

// Inline Web Worker code for OffscreenCanvas rendering
const WORKER_SOURCE = `
  // Ordered Braille density ramp (sparse -> dense) for smoother wave gradients
  const CHARS = '⠁⠂⠄⠈⠐⠠⡀⢀⠃⠅⠘⠨⠊⠋⠌⠍⠎⠏⠑⠒⠓⠔⠕⠖⠗⠙⠚⠛⠜⠝⠞⠟⠡⠢⠣⠤⠥⠦⠧⠩⠪⠫⠬⠭⠮⠯⠱⠲⠳⠴⠵⠶⠷⠹⠺⠻⠼⠽⠾⠿⡁⡂⡃⡄⡅⡆⡇⡉⡊⡋⡌⡍⡎⡏⡑⡒⡓⡔⡕⡖⡗⡙⡚⡛⡜⡝⡞⡟⡡⡢⡣⡤⡥⡦⡧⡩⡪⡫⡬⡭⡮⡯⡱⡲⡳⡴⡵⡶⡷⡹⡺⡻⡼⡽⡾⡿⢁⢂⢃⢄⢅⢆⢇⢉⢊⢋⢌⢍⢎⢏⢑⢒⢓⢔⢕⢖⢗⢙⢚⢛⢜⢝⢞⢟⢡⢢⢣⢤⢥⢦⢧⢩⢪⢫⢬⢭⢮⢯⢱⢲⢳⢴⢵⢶⢷⢹⢺⢻⢼⢽⢾⢿⣀⣁⣂⣃⣄⣅⣆⣇⣉⣊⣋⣌⣍⣎⣏⣑⣒⣓⣔⣕⣖⣗⣙⣚⣛⣜⣝⣞⣟⣡⣢⣣⣤⣥⣦⣧⣩⣪⣫⣬⣭⣮⣯⣱⣲⣳⣴⣵⣶⣷⣹⣺⣻⣼⣽⣾⣿';
  const NUM_TIERS = 6; // Pre-baked opacity & color tiers

  let canvas = null;
  let ctx = null;
  let atlas = null;
  let atlasCellSize = 0;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let isMobile = false;

  let props = {
    backgroundColor: '#000000',
    textColor: '14, 165, 233',
    accentColor: '186, 230, 253', // Bright highlight for wave crests
    gridSize: 80,
    removeWaveLine: true,
    animationSpeed: 2.5,
  };

  let waves = [];
  let clickWaves = [];
  let mouse = { x: -9999, y: -9999, targetX: -9999, targetY: -9999, active: false };

  let running = true;
  let rafId = null;
  let time = 0;
  let lastFrameTime = performance.now();

  function parseRGB(str) {
    return str.split(',').map((n) => parseFloat(n.trim()) || 0);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function initWaves() {
    const g = props.gridSize;
    waves = [];
    for (let i = 0; i < 4; i++) {
      waves.push({
        x: g * (0.2 + Math.random() * 0.6),
        y: g * (0.2 + Math.random() * 0.6),
        frequency: 0.22 + Math.random() * 0.25,
        amplitude: 0.55 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        speed: 0.55 + Math.random() * 0.45,
      });
    }
  }

  // Pre-render all Braille glyphs across 6 color/opacity tiers into a single sprite sheet
  function buildAtlas() {
    if (width === 0 || height === 0) return;
    const currentGridSize = isMobile ? Math.min(props.gridSize, 40) : props.gridSize;
    const cellW = width / currentGridSize;
    const cellH = height / currentGridSize;
    const fontSize = Math.max(8, Math.min(cellW, cellH) * 0.85);
    atlasCellSize = Math.ceil(fontSize * 1.25 * dpr);

    atlas = new OffscreenCanvas(CHARS.length * atlasCellSize, NUM_TIERS * atlasCellSize);
    const aCtx = atlas.getContext('2d');
    aCtx.font = (fontSize * dpr) + 'px monospace';
    aCtx.textAlign = 'center';
    aCtx.textBaseline = 'middle';

    const baseRGB = parseRGB(props.textColor);
    const accentRGB = parseRGB(props.accentColor);

    for (let t = 0; t < NUM_TIERS; t++) {
      const ratio = t / (NUM_TIERS - 1);
      // Blend from base color to bright accent on high-energy peaks
      const blend = Math.pow(ratio, 2.2);
      const r = Math.round(lerp(baseRGB[0], accentRGB[0], blend));
      const g = Math.round(lerp(baseRGB[1], accentRGB[1], blend));
      const b = Math.round(lerp(baseRGB[2], accentRGB[2], blend));
      const alpha = (0.25 + ratio * 0.75).toFixed(2);

      aCtx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
      const cy = t * atlasCellSize + atlasCellSize * 0.5;

      for (let i = 0; i < CHARS.length; i++) {
        const cx = i * atlasCellSize + atlasCellSize * 0.5;
        aCtx.fillText(CHARS[i], cx, cy);
      }
    }
  }

  function resize(newW, newH, newDpr) {
    width = newW;
    height = newH;
    dpr = Math.min(newDpr || 1, 2); // Cap DPR at 2 for high-DPI performance
    if (!canvas || width === 0 || height === 0) return;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildAtlas();
  }

  function drawFrame(now) {
    rafId = null;
    if (!ctx || !atlas || width === 0 || height === 0) return;

    const dt = Math.min((now - lastFrameTime) / 1000, 0.05); // Cap delta to avoid jumps
    lastFrameTime = now;
    time += props.animationSpeed * dt;

    // Smoothly interpolate mouse position for a fluid wake
    if (mouse.active) {
      mouse.x += (mouse.targetX - mouse.x) * 0.18;
      mouse.y += (mouse.targetY - mouse.y) * 0.18;
    }

    // Clear background
    ctx.fillStyle = props.backgroundColor;
    ctx.fillRect(0, 0, width, height);

    const currentGridSize = isMobile ? Math.min(props.gridSize, 40) : props.gridSize;
    const cellW = width / currentGridSize;
    const cellH = height / currentGridSize;
    const drawSize = atlasCellSize / dpr;
    const halfDraw = drawSize * 0.5;

    const mouseGridX = mouse.x / cellW;
    const mouseGridY = mouse.y / cellH;

    // Prune expired click waves once per frame (not inside the 6400x loop)
    const maxAge = 3500;
    if (clickWaves.length > 0) {
      clickWaves = clickWaves.filter((w) => now - w.time < maxAge);
    }
    const numClickWaves = clickWaves.length;
    const numWaves = waves.length;
    const charLenMinus1 = CHARS.length - 1;
    const maxTier = NUM_TIERS - 1;

    // Precompute click wave radii once per frame
    const activeClicks = numClickWaves > 0
      ? clickWaves.map((w) => {
          const age = now - w.time;
          const progress = age / maxAge;
          return {
            x: w.x,
            y: w.y,
            radius: progress * currentGridSize * 0.85,
            width: currentGridSize * 0.16,
            strength: (1 - progress) * w.intensity,
          };
        })
      : null;

    for (let y = 0; y < currentGridSize; y++) {
      const py = y * cellH + cellH * 0.5 - halfDraw;
      for (let x = 0; x < currentGridSize; x++) {
        let totalWave = 0;

        // Ambient waves
        for (let i = 0; i < numWaves; i++) {
          const w = waves[i];
          const dx = x - w.x;
          const dy = y - w.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 900) continue;
          const dist = Math.sqrt(distSq);
          totalWave +=
            (Math.sin(dist * w.frequency - time * w.speed + w.phase) * w.amplitude) /
            (1 + dist * 0.1);
        }

        // Mouse wave & proximity ripple
        if (mouse.active) {
          const mdx = x - mouseGridX;
          const mdy = y - mouseGridY;
          const mDistSq = mdx * mdx + mdy * mdy;
          if (mDistSq < 625) {
            const mDist = Math.sqrt(mDistSq);
            totalWave +=
              Math.sin(mDist * 0.35 - time * 2.2) / (1 + mDist * 0.12);
            if (mDist < 10) {
              totalWave += (1 - mDist * 0.1) * 0.85 * Math.sin(time * 3);
            }
          }
        }

        // Click shockwaves
        if (activeClicks) {
          for (let c = 0; c < numClickWaves; c++) {
            const cw = activeClicks[c];
            const cdx = x - cw.x;
            const cdy = y - cw.y;
            const cDist = Math.sqrt(cdx * cdx + cdy * cdy);
            const diff = Math.abs(cDist - cw.radius);
            if (diff < cw.width) {
              const proximity = 1 - diff / cw.width;
              totalWave += cw.strength * proximity * Math.sin((cDist - cw.radius) * 0.55);
            }
          }
        }

        if (totalWave > 0.15 || totalWave < -0.15) {
          const normalized = Math.max(0, Math.min(1, (totalWave + 2) * 0.25));
          const charIdx = (normalized * charLenMinus1) | 0;
          const tierIdx = (normalized * maxTier) | 0;

          // GPU-accelerated blit from pre-rendered atlas
          ctx.drawImage(
            atlas,
            charIdx * atlasCellSize,
            tierIdx * atlasCellSize,
            atlasCellSize,
            atlasCellSize,
            x * cellW + cellW * 0.5 - halfDraw,
            py,
            drawSize,
            drawSize
          );
        }
      }
    }

    // Optional shockwave rings
    if (!props.removeWaveLine && activeClicks) {
      ctx.lineWidth = 1;
      for (let c = 0; c < numClickWaves; c++) {
        const cw = clickWaves[c];
        const progress = (now - cw.time) / maxAge;
        const radius = progress * Math.min(width, height) * 0.5;
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(' + props.accentColor + ',' + ((1 - progress) * 0.35) + ')';
        ctx.arc(cw.x * cellW, cw.y * cellH, radius, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    if (running) {
      rafId = requestAnimationFrame(drawFrame);
    }
  }

  function startLoop() {
    if (running && rafId === null) {
      lastFrameTime = performance.now();
      rafId = requestAnimationFrame(drawFrame);
    }
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  self.onmessage = (e) => {
    const { type, payload } = e.data;
    switch (type) {
      case 'init':
        canvas = payload.canvas;
        ctx = canvas.getContext('2d', { alpha: false });
        isMobile = payload.isMobile;
        props = { ...props, ...payload.props };
        initWaves();
        resize(payload.width, payload.height, payload.dpr);
        running = payload.running;
        if (running) startLoop();
        else drawFrame(performance.now());
        break;

      case 'resize':
        resize(payload.width, payload.height, payload.dpr);
        if (!running) drawFrame(performance.now());
        break;

      case 'props': {
        const needsAtlas =
          payload.textColor !== props.textColor ||
          payload.accentColor !== props.accentColor ||
          payload.gridSize !== props.gridSize;
        const needsWaves = payload.gridSize !== props.gridSize;
        props = { ...props, ...payload };
        if (needsWaves) initWaves();
        if (needsAtlas) buildAtlas();
        if (!running) drawFrame(performance.now());
        break;
      }

      case 'mouse':
        mouse.targetX = payload.x;
        mouse.targetY = payload.y;
        if (!mouse.active) {
          mouse.x = payload.x;
          mouse.y = payload.y;
          mouse.active = true;
        }
        break;

      case 'mouseLeave':
        mouse.active = false;
        break;

      case 'click': {
        const currentGridSize = isMobile ? Math.min(props.gridSize, 40) : props.gridSize;
        clickWaves.push({
          x: (payload.x / width) * currentGridSize,
          y: (payload.y / height) * currentGridSize,
          time: performance.now(),
          intensity: 2.2,
        });
        break;
      }

      case 'running':
        running = payload;
        if (running) startLoop();
        else stopLoop();
        break;
    }
  };
`;

const DelicateAsciiDots = ({
  backgroundColor = '#000000',
  textColor = '14, 165, 233',
  accentColor = '186, 230, 253',
  gridSize = 80,
  removeWaveLine = true,
  animationSpeed = 2.5,
}) => {
  const containerRef = useRef(null);
  const workerRef = useRef(null);

  // Push prop updates to the worker without restarting it
  useEffect(() => {
    workerRef.current?.postMessage({
      type: 'props',
      payload: { backgroundColor, textColor, accentColor, gridSize, removeWaveLine, animationSpeed },
    });
  }, [backgroundColor, textColor, accentColor, gridSize, removeWaveLine, animationSpeed]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Create canvas imperatively so React StrictMode double-mount never conflicts with transferControlToOffscreen
    const canvas = document.createElement('canvas');
    canvas.className = 'block w-full h-full';
    container.appendChild(canvas);

    const blob = new Blob([WORKER_SOURCE], { type: 'application/javascript' });
    const workerUrl = URL.createObjectURL(blob);
    const worker = new Worker(workerUrl);
    workerRef.current = worker;

    const offscreen = canvas.transferControlToOffscreen();
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let inView = true;

    const getRunning = () => !reducedMotion && inView && !document.hidden;
    const rect = container.getBoundingClientRect();

    worker.postMessage(
      {
        type: 'init',
        payload: {
          canvas: offscreen,
          width: rect.width,
          height: rect.height,
          dpr: window.devicePixelRatio || 1,
          isMobile,
          running: getRunning(),
          props: { backgroundColor, textColor, accentColor, gridSize, removeWaveLine, animationSpeed },
        },
      },
      [offscreen]
    );

    const syncRunning = () => {
      worker.postMessage({ type: 'running', payload: getRunning() });
    };

    const resizeObserver = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      worker.postMessage({
        type: 'resize',
        payload: { width, height, dpr: window.devicePixelRatio || 1 },
      });
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncRunning();
    });
    intersectionObserver.observe(container);

    const handleMouseMove = (e) => {
      const r = canvas.getBoundingClientRect();
      worker.postMessage({
        type: 'mouse',
        payload: { x: e.clientX - r.left, y: e.clientY - r.top },
      });
    };

    const handleMouseLeave = () => {
      worker.postMessage({ type: 'mouseLeave' });
    };

    const handleMouseDown = (e) => {
      const r = canvas.getBoundingClientRect();
      worker.postMessage({
        type: 'click',
        payload: { x: e.clientX - r.left, y: e.clientY - r.top },
      });
    };

    document.addEventListener('visibilitychange', syncRunning);
    canvas.addEventListener('mousemove', handleMouseMove, { passive: true });
    canvas.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    canvas.addEventListener('mousedown', handleMouseDown, { passive: true });

    return () => {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', syncRunning);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      canvas.removeEventListener('mousedown', handleMouseDown);
      worker.terminate();
      URL.revokeObjectURL(workerUrl);
      workerRef.current = null;
      canvas.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] overflow-hidden"
      style={{ backgroundColor }}
    />
  );
};

export default DelicateAsciiDots;
