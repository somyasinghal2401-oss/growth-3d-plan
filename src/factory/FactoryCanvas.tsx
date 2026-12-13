import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { FACTORY_SCENES, type SceneId, type StationPoint } from './factoryData';
import { createFactoryTextures } from './textures';
import { buildGrowthFactory } from './models';

export interface FactoryCanvasProps {
  activeSceneId: SceneId;
  isPlaying: boolean;
  cameraMode: 'cinema' | 'orbit';
  selectedStationId?: string | null;
  onSelectStation?: (stationId: string) => void;
  onUserOrbitStart?: () => void;
}

const SOFTWARE_GL_REGEX = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i;

export function FactoryCanvas({
  activeSceneId,
  isPlaying,
  cameraMode,
  selectedStationId,
  onSelectStation,
  onUserOrbitStart,
}: FactoryCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const stationRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Live reactive refs so the WebGL loop reads latest React state without tearing down WebGL
  const stateRef = useRef({
    activeSceneId,
    isPlaying,
    cameraMode,
    onUserOrbitStart,
    sceneElapsed: 0,
    lastSceneId: activeSceneId,
  });

  useEffect(() => {
    if (stateRef.current.lastSceneId !== activeSceneId) {
      stateRef.current.sceneElapsed = 0;
      stateRef.current.lastSceneId = activeSceneId;
    }
    stateRef.current.activeSceneId = activeSceneId;
    stateRef.current.isPlaying = isPlaying;
    stateRef.current.cameraMode = cameraMode;
    stateRef.current.onUserOrbitStart = onUserOrbitStart;
  }, [activeSceneId, isPlaying, cameraMode, onUserOrbitStart]);

  const activeScene = useMemo(
    () => FACTORY_SCENES.find((s) => s.id === activeSceneId) ?? FACTORY_SCENES[0],
    [activeSceneId]
  );

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Probe WebGL renderer string to detect software rasterizers (SwiftShader / llvmpipe)
    let isSoftwareGl = false;
    try {
      const probeCanvas = document.createElement('canvas');
      const probeGl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
      if (probeGl) {
        const dbg = probeGl.getExtension('WEBGL_debug_renderer_info');
        const rendererStr = dbg
          ? String(probeGl.getParameter(dbg.UNMASKED_RENDERER_WEBGL))
          : String(probeGl.getParameter(probeGl.RENDERER));
        isSoftwareGl = SOFTWARE_GL_REGEX.test(rendererStr);
      }
    } catch {
      isSoftwareGl = false;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: isSoftwareGl ? 'default' : 'high-performance',
    });
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = !isSoftwareGl;
    if (!isSoftwareGl) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    const canvasEl = renderer.domElement;
    canvasEl.style.display = 'block';
    canvasEl.style.width = '100%';
    canvasEl.style.height = '100%';
    container.appendChild(canvasEl);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f141b);
    scene.fog = new THREE.Fog(0x0f141b, 38, 96);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.25, 160);
    const initialScene = FACTORY_SCENES[0];
    camera.position.set(
      initialScene.cameraPos[0] - 8,
      initialScene.cameraPos[1] + 1.2,
      initialScene.cameraPos[2] - 2
    );

    // PMREM Environment lighting for metallic steel & chrome surfaces
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.68;

    // 3-Point Industrial Lighting Rig (<= 3 shadow-casting lights)
    const hemiLight = new THREE.HemisphereLight(0xcbd5e1, 0x1e293b, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.85);
    keyLight.position.set(16, 26, 22);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 2;
      keyLight.shadow.camera.far = 85;
      keyLight.shadow.camera.left = -36;
      keyLight.shadow.camera.right = 36;
      keyLight.shadow.camera.top = 26;
      keyLight.shadow.camera.bottom = -26;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.72);
    rimLight.position.set(-28, 16, -20);
    scene.add(rimLight);

    // Procedural Industrial Textures & Composite Multi-Part Factory Rig
    const texSet = createFactoryTextures(renderer.capabilities.getMaxAnisotropy());
    const rig = buildGrowthFactory(texSet, !isSoftwareGl);
    scene.add(rig.root);

    // OrbitControls for interactive inspection when user selects Orbit mode
    const controls = new OrbitControls(camera, canvasEl);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.minDistance = 6;
    controls.maxDistance = 62;
    controls.target.set(...initialScene.cameraTarget);

    const handleOrbitStart = () => {
      if (stateRef.current.cameraMode === 'cinema') {
        stateRef.current.onUserOrbitStart?.();
      }
    };
    controls.addEventListener('start', handleOrbitStart);

    // Pre-allocated vectors for zero-GC animation loop
    const _camDesired = new THREE.Vector3(...initialScene.cameraPos);
    const _targetDesired = new THREE.Vector3(...initialScene.cameraTarget);
    const _projVec = new THREE.Vector3();

    let disposed = false;
    let rafId = 0;
    let timerId = 0;
    let prevMs = performance.now();
    let totalSimSec = 0;

    // Fence-paced GPU/SoftwareGL scheduler
    const gl = renderer.getContext() as WebGL2RenderingContext;
    const canSync = !isSoftwareGl && typeof gl.fenceSync === 'function';

    const scheduleNext = (fn: () => void) => {
      if (disposed) return;
      if (isSoftwareGl) {
        if (canSync) {
          const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
          gl.flush();
          const poll = () => {
            if (disposed) return;
            const status = sync
              ? gl.clientWaitSync(sync, 0, 0)
              : gl.ALREADY_SIGNALED;
            if (status === gl.ALREADY_SIGNALED || status === gl.CONDITION_SATISFIED) {
              if (sync) gl.deleteSync(sync);
              timerId = window.setTimeout(fn, 65);
            } else {
              timerId = window.setTimeout(poll, 24);
            }
          };
          timerId = window.setTimeout(poll, 45);
        } else {
          timerId = window.setTimeout(fn, 80);
        }
      } else {
        rafId = window.requestAnimationFrame(fn);
      }
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.1, Math.max(0.004, (now - prevMs) / 1000));
      prevMs = now;

      const st = stateRef.current;
      const curScene = FACTORY_SCENES.find((s) => s.id === st.activeSceneId) ?? FACTORY_SCENES[0];
      if (st.isPlaying) {
        totalSimSec += dt;
        st.sceneElapsed += dt;
      }

      // 1. Scene 1 Hangar Door Opening & Sequential High-Bay Lighting
      const doorTargetOpen = st.activeSceneId === 1
        ? THREE.MathUtils.clamp((st.sceneElapsed - 0.6) / 2.2, 0, 1)
        : 1;
      const doorSlide = THREE.MathUtils.lerp(
        Math.abs(rig.doorLeft.position.z + 2.95) / 5.4,
        doorTargetOpen,
        1 - Math.exp(-3.5 * dt)
      );
      rig.doorLeft.position.z = -2.95 - doorSlide * 5.4;
      rig.doorRight.position.z = 2.95 + doorSlide * 5.4;

      rig.bayLightMaterials.forEach((mat, idx) => {
        const activationThreshold = st.activeSceneId === 1 ? 1.1 + idx * 0.42 : 0;
        const targetGlow = st.sceneElapsed >= activationThreshold || st.activeSceneId > 1 ? 1.35 : 0.08;
        mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, targetGlow, 1 - Math.exp(-5 * dt));
        if (rig.bayLights[idx]) {
          rig.bayLights[idx].intensity = mat.emissiveIntensity * 14;
        }
      });

      // 2. Continuous Machinery & Conveyor Belt Motion (paused only if user pauses)
      const machineFactor =
        st.activeSceneId === 1 ? THREE.MathUtils.clamp((st.sceneElapsed - 1.3) / 1.8, 0.15, 1) : 1;
      const animTime = totalSimSec;

      if (st.isPlaying) {
        texSet.conveyorBelt.offset.x = -animTime * 0.45 * machineFactor;
      }

      for (let i = 0; i < rig.gears.length; i++) {
        const g = rig.gears[i];
        g.mesh.rotation[g.axis] = animTime * g.speed * machineFactor;
      }

      // Hardware items riding the main conveyor spine (x = -23 to +21.5)
      for (let i = 0; i < rig.beltProducts.length; i++) {
        const bp = rig.beltProducts[i];
        const progress = (bp.offsetAlongBelt + animTime * 0.042 * machineFactor) % 1;
        bp.group.position.x = -22.5 + progress * 44.5;
        bp.group.rotation.y = animTime * 0.55 + i * 0.4;
      }

      // 3. Quality Control Optical Scanner Sweep & Progress Pulsing
      rig.qcScanner.position.x = Math.sin(animTime * 1.45) * 2.1;
      for (let i = 0; i < rig.qcProgressBars.length; i++) {
        const bar = rig.qcProgressBars[i];
        bar.scale.x = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(animTime * 2.0 + i * 1.1));
      }

      // 4. Articulated Robotic Arms (Packaging & Dispatch)
      for (let i = 0; i < rig.robotArms.length; i++) {
        const arm = rig.robotArms[i];
        const p = animTime * 1.5 + arm.phaseOffset;
        arm.baseTurret.rotation.y = (i === 0 ? 0 : Math.PI) + Math.sin(p) * 0.62;
        arm.lowerArm.rotation.z = Math.sin(p * 1.3) * 0.28 - 0.18;
        arm.upperArm.rotation.z = Math.cos(p * 1.3) * 0.35 + 0.45;
      }

      // Dispatch Cartons sliding into Truck Bay
      for (let i = 0; i < rig.dispatchBoxes.length; i++) {
        const db = rig.dispatchBoxes[i];
        const cycle = (animTime * 0.18 + db.phaseOffset) % 1;
        db.mesh.position.x = 18.8 + cycle * 6.8;
        db.mesh.position.y = cycle > 0.85 ? 1.25 - (cycle - 0.85) * 2.0 : 1.25;
      }

      // 5. Miniature Workers Subtle Inspection Movements
      for (let i = 0; i < rig.workers.length; i++) {
        const w = rig.workers[i];
        const wp = animTime * 1.8 + w.phaseOffset;
        w.head.rotation.y = Math.sin(wp * 0.65) * 0.25;
        w.rightArm.rotation.x = Math.sin(wp * 1.4) * 0.28;
      }

      // Highlight active department station beacons
      rig.stationBeacons.forEach((mat, idx) => {
        const inActiveDept =
          (st.activeSceneId === 2 && idx < 5) ||
          (st.activeSceneId === 3 && idx >= 5 && idx < 10) ||
          (st.activeSceneId === 4 && idx >= 10) ||
          st.activeSceneId === 6;
        mat.emissiveIntensity = inActiveDept ? 1.15 : 0.28;
      });

      // 6. Smooth Camera Fly-Through (Cinema Mode) or Manual Orbit
      if (st.cameraMode === 'cinema') {
        const swayX = Math.sin(animTime * 0.25) * 0.6;
        const swayY = Math.cos(animTime * 0.22) * 0.22;
        if (st.activeSceneId === 1) {
          // Smooth entrance push through opening doors
          const push = THREE.MathUtils.clamp(st.sceneElapsed / 5.5, 0, 1);
          _camDesired.set(
            THREE.MathUtils.lerp(-39.5, -24.5, push),
            THREE.MathUtils.lerp(5.8, 6.6, push),
            THREE.MathUtils.lerp(6.8, 9.2, push)
          );
          _targetDesired.set(
            THREE.MathUtils.lerp(-22.0, -13.5, push),
            THREE.MathUtils.lerp(4.2, 2.8, push),
            1.4
          );
        } else {
          _camDesired.set(
            curScene.cameraPos[0] + swayX,
            curScene.cameraPos[1] + swayY,
            curScene.cameraPos[2]
          );
          _targetDesired.set(
            curScene.cameraTarget[0],
            curScene.cameraTarget[1],
            curScene.cameraTarget[2]
          );
        }

        const dampFactor = 3.2;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _camDesired.x, dampFactor, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _camDesired.y, dampFactor, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _camDesired.z, dampFactor, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetDesired.x, dampFactor, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetDesired.y, dampFactor, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetDesired.z, dampFactor, dt);
        camera.lookAt(controls.target);
      } else {
        controls.update();
      }

      // 7. Project Floating 3D Station Anchors onto 2D DOM Overlay Refs (zero GC, zero React setState)
      const stations: StationPoint[] = curScene.stations;
      const cw = container.clientWidth;
      const ch = container.clientHeight;
      for (let i = 0; i < stations.length; i++) {
        const s = stations[i];
        const el = stationRefs.current[s.id];
        if (!el) continue;
        _projVec.set(s.position[0], s.position[1], s.position[2]);
        _projVec.project(camera);
        if (_projVec.z > 1 || _projVec.z < -1) {
          el.style.opacity = '0';
          continue;
        }
        const sx = (_projVec.x * 0.5 + 0.5) * cw;
        const sy = (-_projVec.y * 0.5 + 0.5) * ch;
        el.style.opacity = '1';
        el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
      }

      renderer.render(scene, camera);
      scheduleNext(tick);
    };

    const onResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      window.removeEventListener('resize', onResize);
      controls.removeEventListener('start', handleOrbitStart);
      controls.dispose();
      texSet.dispose();
      envTarget.dispose();
      pmrem.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
      renderer.dispose();
      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0F141B]">
      {/* Isolated Three.js Mount Container */}
      <div ref={mountRef} className="w-full h-full" />

      {/* 3D-Projected Floating Station Labels for Active Department */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-10">
        {activeScene.stations.map((station) => {
          const isSelected = selectedStationId === station.id;
          return (
            <div
              key={station.id}
              ref={(el) => {
                stationRefs.current[station.id] = el;
              }}
              style={{ opacity: 0, left: 0, top: 0 }}
              className="absolute will-change-transform transition-opacity duration-200"
            >
              <div className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => onSelectStation?.(station.id)}
                  className={`pointer-events-auto cursor-pointer px-2.5 py-1 border shadow-[0_6px_18px_rgba(0,0,0,0.65)] transition-colors ${
                    isSelected
                      ? 'bg-[#2563EB] border-[#FACC15]'
                      : 'bg-[#0F141B]/95 border-[#38BDF8]/70 hover:border-[#FACC15]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 whitespace-nowrap">
                    <span className="font-mono-num text-[10px] font-bold text-[#FACC15]">
                      {station.code}
                    </span>
                    <span className="text-[11px] font-semibold tracking-tight text-[#F1F5F9]">
                      {station.label}
                    </span>
                    <span className="font-mono-num text-[9px] text-[#94A3B8] border-l border-[#334155] pl-1.5">
                      {station.dayRange}
                    </span>
                  </div>
                </button>
                <div className="w-px h-5 bg-[#38BDF8]/80" />
                <div className="w-2 h-2 rotate-45 bg-[#FACC15] border border-[#0F141B]" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
