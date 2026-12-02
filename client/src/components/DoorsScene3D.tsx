import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { DOORS, type DoorId } from "@/data/site";
import { getDeviceMotionProfile } from "@/lib/devicePerf";

interface DoorsScene3DProps {
  activeDoorId: DoorId | null;
  enteringDoorId: DoorId | null;
  onHoverDoor: (id: DoorId | null) => void;
  onEnterDoor: (id: DoorId) => void;
}

function createFlutedBumpTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const stripes = 30;
    const stripeW = canvas.width / stripes;
    for (let i = 0; i < stripes; i++) {
      const grad = ctx.createLinearGradient(i * stripeW, 0, (i + 1) * stripeW, 0);
      grad.addColorStop(0, "#424242");
      grad.addColorStop(0.5, "#f2f2f2");
      grad.addColorStop(1, "#424242");
      ctx.fillStyle = grad;
      ctx.fillRect(i * stripeW, 0, stripeW, canvas.height);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
    grad.addColorStop(0, "rgba(0, 0, 0, 0.62)");
    grad.addColorStop(0.55, "rgba(0, 0, 0, 0.25)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  return new THREE.CanvasTexture(canvas);
}

function createBrassPlateTexture(label: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 340;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#fff6c7");
    grad.addColorStop(0.45, "#f0c857");
    grad.addColorStop(1, "#c49425");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Crisp engraved border
    ctx.strokeStyle = "rgba(42, 28, 4, 0.55)";
    ctx.lineWidth = 10;
    ctx.strokeRect(16, 16, canvas.width - 32, canvas.height - 32);

    // High-contrast crisp typography
    ctx.fillStyle = "#140e02";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const lines = label.split("\n");
    ctx.font = "800 76px Inter, system-ui, sans-serif";
    if (lines.length === 1) {
      ctx.fillText(lines[0], canvas.width / 2, canvas.height / 2);
    } else {
      ctx.fillText(lines[0], canvas.width / 2, canvas.height / 2 - 46);
      ctx.fillText(lines[1], canvas.width / 2, canvas.height / 2 + 48);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createArchDoorShape(width: number, rectHeight: number): THREE.Shape {
  const radius = width / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-radius, 0);
  shape.lineTo(-radius, rectHeight);
  shape.absarc(0, rectHeight, radius, Math.PI, 0, true);
  shape.lineTo(radius, 0);
  shape.closePath();
  return shape;
}

function createArchFrameShape(
  innerW: number,
  innerRectH: number,
  border: number
): THREE.Shape {
  const outer = createArchDoorShape(innerW + border * 2, innerRectH);
  const hole = new THREE.Path();
  const r = innerW / 2;
  hole.moveTo(-r, 0);
  hole.lineTo(r, 0);
  hole.lineTo(r, innerRectH);
  hole.absarc(0, innerRectH, r, 0, Math.PI, false);
  hole.closePath();
  outer.holes.push(hole);
  return outer;
}

export function DoorsScene3D({
  activeDoorId,
  enteringDoorId,
  onHoverDoor,
  onEnterDoor,
}: DoorsScene3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const activeDoorRef = useRef<DoorId | null>(activeDoorId);
  const enteringDoorRef = useRef<DoorId | null>(enteringDoorId);
  const onHoverRef = useRef(onHoverDoor);
  const onEnterRef = useRef(onEnterDoor);

  useEffect(() => {
    activeDoorRef.current = activeDoorId;
  }, [activeDoorId]);

  useEffect(() => {
    enteringDoorRef.current = enteringDoorId;
  }, [enteringDoorId]);

  useEffect(() => {
    onHoverRef.current = onHoverDoor;
    onEnterRef.current = onEnterDoor;
  }, [onHoverDoor, onEnterDoor]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const profile = getDeviceMotionProfile();

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: profile.tier !== "low",
        alpha: true,
        powerPreference: profile.tier === "low" ? "low-power" : "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x181f23);
    scene.fog = new THREE.Fog(0x181f23, 14, 30);

    const baseFov = 40;
    const camera = new THREE.PerspectiveCamera(
      baseFov,
      host.clientWidth / Math.max(1, host.clientHeight),
      0.1,
      60
    );

    // Use 2x2 stacked mezzanine layout for phones & portrait/compact tablets; keep desktop 4-across untouched
    const isStackedGrid = () => {
      const aspect = host.clientWidth / Math.max(1, host.clientHeight);
      return (
        host.clientWidth < 768 ||
        (host.clientWidth <= 1180 &&
          (window.innerHeight >= window.innerWidth || aspect < 1.32))
      );
    };

    const getCameraFraming = () => {
      const aspect = host.clientWidth / Math.max(1, host.clientHeight);
      if (isStackedGrid()) {
        // Fit 2x2 doors (~4.5w x 7.55h) comfortably inside mobile & tablet screens without edge clipping
        const zForW = 5.4 / (0.728 * Math.max(0.45, aspect));
        return {
          y: 3.72,
          z: Math.max(11.6, zForW),
          lookY: 3.68,
        };
      }
      if (aspect < 1.05) return { y: 1.82, z: 11.4, lookY: 1.66 };
      if (aspect < 1.38) return { y: 1.82, z: 9.4, lookY: 1.66 };
      return { y: 1.82, z: 7.8, lookY: 1.66 };
    };
    const initialFrame = getCameraFraming();
    camera.position.set(0, initialFrame.y, initialFrame.z);
    camera.lookAt(0, initialFrame.lookY, 0);

    renderer.setPixelRatio(profile.maxPixelRatio);
    renderer.setSize(host.clientWidth, Math.max(1, host.clientHeight));
    renderer.shadowMap.enabled = profile.enableShadows;
    if (profile.enableShadows) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }
    renderer.domElement.className = "w-full h-full block touch-pan-y";
    host.appendChild(renderer.domElement);

    // Studio Gallery Lighting (dedicated front fill so door plaques are crystal clear)
    const hemiLight = new THREE.HemisphereLight(0xf0f6fc, 0x151a1e, 1.05);
    scene.add(hemiLight);

    const frontWashLight = new THREE.DirectionalLight(0xffffff, 1.15);
    frontWashLight.position.set(0, 3.2, 8.5);
    scene.add(frontWashLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.25);
    keyLight.position.set(4.2, 6.8, 6.5);
    if (profile.enableShadows) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
    }
    scene.add(keyLight);

    const disposables: { dispose: () => void }[] = [];

    // Studio Floor
    const floorGeo = new THREE.PlaneGeometry(42, 20);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x13181c,
      roughness: 0.45,
      metalness: 0.25,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = profile.enableShadows;
    scene.add(floor);

    // Back Wall + Architectural Baseboard Molding + Mobile Upper Tier Shelf
    const wallGeo = new THREE.PlaneGeometry(42, 24);
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0x1d252a,
      roughness: 0.85,
      metalness: 0.05,
    });
    const backWall = new THREE.Mesh(wallGeo, wallMat);
    backWall.position.set(0, 10.5, -0.45);
    scene.add(backWall);

    const moldingGeo = new THREE.BoxGeometry(42, 0.14, 0.08);
    const moldingMat = new THREE.MeshStandardMaterial({
      color: 0x2a333a,
      roughness: 0.55,
      metalness: 0.12,
    });
    const molding = new THREE.Mesh(moldingGeo, moldingMat);
    molding.position.set(0, 0.07, -0.41);
    scene.add(molding);

    const upperShelfGeo = new THREE.BoxGeometry(6.6, 0.14, 0.54);
    const upperShelf = new THREE.Mesh(upperShelfGeo, moldingMat);
    upperShelf.position.set(0, 3.89, -0.18);
    upperShelf.visible = isStackedGrid();
    scene.add(upperShelf);

    const bumpTex = createFlutedBumpTexture();
    const shadowTex = createContactShadowTexture();
    disposables.push(
      upperShelfGeo,
      floorGeo,
      floorMat,
      wallGeo,
      wallMat,
      moldingGeo,
      moldingMat,
      bumpTex,
      shadowTex
    );

    const doorW = 1.76;
    const doorRectH = 2.58;
    const doorDepth = 0.07;
    const frameBorder = 0.12;

    // Slab positioned so left edge is at x=0 and front sits cleanly inside frame
    const slabGeo = new THREE.ExtrudeGeometry(createArchDoorShape(doorW, doorRectH), {
      depth: doorDepth,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 2,
      curveSegments: profile.curveSegments,
    });
    slabGeo.translate(doorW / 2, 0, -doorDepth);

    const frameGeo = new THREE.ExtrudeGeometry(
      createArchFrameShape(doorW + 0.03, doorRectH + 0.01, frameBorder),
      {
        depth: 0.24,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.016,
        bevelSegments: 2,
        curveSegments: profile.curveSegments,
      }
    );

    // Deep recessed corridor alcove inside every doorway (zero clipping)
    const portalGeo = new THREE.ExtrudeGeometry(
      createArchDoorShape(doorW + 0.04, doorRectH + 0.02),
      { depth: 0.9, bevelEnabled: false, curveSegments: profile.curveSegments }
    );

    const thresholdGeo = new THREE.BoxGeometry(
      doorW + frameBorder * 2 + 0.1,
      0.045,
      0.38
    );
    const contactShadowGeo = new THREE.PlaneGeometry(2.55, 1.4);

    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x3b454d,
      roughness: 0.48,
      metalness: 0.22,
    });
    const portalMat = new THREE.MeshStandardMaterial({
      color: 0x090d11,
      roughness: 0.9,
      side: THREE.BackSide,
    });
    const portalBackMat = new THREE.MeshBasicMaterial({ color: 0x070a0d });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xecc454,
      emissive: new THREE.Color(0x3a2905),
      emissiveIntensity: 0.25,
      roughness: 0.24,
      metalness: 0.78,
    });
    const contactShadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.85,
    });

    // Larger, high-legibility nameplate plaque
    const plateGeo = new THREE.BoxGeometry(1.12, 0.36, 0.022);
    const handleBaseGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.045, 16);
    handleBaseGeo.rotateX(Math.PI / 2);
    const handleLeverGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.29, 12);
    handleLeverGeo.rotateZ(Math.PI / 2);
    handleLeverGeo.translate(-0.125, 0, 0);
    const keyholeGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.02, 12);
    keyholeGeo.rotateX(Math.PI / 2);

    // Static full-doorway arch collider so hover/clicking left OR right never drops
    const hitGeo = new THREE.ExtrudeGeometry(
      createArchDoorShape(doorW + frameBorder * 2.2, doorRectH + 0.04),
      { depth: 0.02, bevelEnabled: false, curveSegments: profile.curveSegments }
    );
    const hitMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
      colorWrite: false,
      side: THREE.DoubleSide,
    });

    disposables.push(
      slabGeo,
      frameGeo,
      portalGeo,
      thresholdGeo,
      contactShadowGeo,
      frameMat,
      portalMat,
      portalBackMat,
      brassMat,
      contactShadowMat,
      plateGeo,
      handleBaseGeo,
      handleLeverGeo,
      keyholeGeo,
      hitGeo,
      hitMat
    );

    interface DoorRig {
      id: DoorId;
      index: number;
      group: THREE.Group;
      hinge: THREE.Group;
      handlePivot: THREE.Group;
      slabMat: THREE.MeshStandardMaterial;
      baseColor: THREE.Color;
      baseX: number;
      baseY: number;
      innerLight: THREE.PointLight;
    }

    const spacing = 2.55;
    const startX = -((DOORS.length - 1) * spacing) / 2;
    const doorRigs: DoorRig[] = [];
    const hitMeshes: THREE.Object3D[] = [];

    const getDoorTargetCoords = (idx: number, mobile: boolean) => {
      if (!mobile) {
        return { x: startX + idx * spacing, y: 0 };
      }
      const col = idx % 2;
      const row = Math.floor(idx / 2); // row 0 = top row, row 1 = bottom row
      return {
        x: col === 0 ? -1.25 : 1.25,
        y: row === 0 ? 3.92 : 0,
      };
    };

    DOORS.forEach((spec, idx) => {
      const initialCoords = getDoorTargetCoords(idx, isStackedGrid());
      const baseX = initialCoords.x;
      const baseY = initialCoords.y;
      const group = new THREE.Group();
      group.position.set(baseX, baseY, 0);
      scene.add(group);

      // Soft floor contact shadow
      const cShadow = new THREE.Mesh(contactShadowGeo, contactShadowMat);
      cShadow.rotation.x = -Math.PI / 2;
      cShadow.position.set(0, 0.004, 0.32);
      group.add(cShadow);

      // Threshold plinth
      const threshold = new THREE.Mesh(thresholdGeo, frameMat);
      threshold.position.set(0, 0.022, -0.04);
      threshold.receiveShadow = profile.enableShadows;
      group.add(threshold);

      // Arched outer frame sitting cleanly on threshold
      const frameMesh = new THREE.Mesh(frameGeo, frameMat);
      frameMesh.position.set(0, 0.04, -0.22);
      frameMesh.castShadow = profile.enableShadows;
      frameMesh.receiveShadow = profile.enableShadows;
      group.add(frameMesh);

      // Deep dark interior chamber behind the door
      const portalMesh = new THREE.Mesh(portalGeo, portalBackMat);
      portalMesh.position.set(0, 0.04, -1.08);
      group.add(portalMesh);

      // Warm interior doorway light
      const innerLight = new THREE.PointLight(0xffebb8, 0, 6.2);
      innerLight.position.set(0, 1.85, -0.65);
      group.add(innerLight);

      // Hinge pivot positioned cleanly in front of arch jamb so doors swing OUTWARD with zero clipping
      const hinge = new THREE.Group();
      hinge.position.set(-doorW / 2, 0.045, 0.055);
      group.add(hinge);

      const baseColor = new THREE.Color(spec.colorHex);
      const slabMat = new THREE.MeshStandardMaterial({
        color: baseColor.clone(),
        roughness: 0.44,
        metalness: 0.12,
        bumpMap: bumpTex,
        bumpScale: 0.011,
      });
      const slabMesh = new THREE.Mesh(slabGeo, slabMat);
      slabMesh.castShadow = profile.enableShadows;
      slabMesh.receiveShadow = profile.enableShadows;
      slabMesh.userData = { doorId: spec.id };
      hinge.add(slabMesh);

      // Fixed invisible collider spanning entire doorway + frame so right-side hover/clicks never drop when door swings out
      const hitZone = new THREE.Mesh(hitGeo, hitMat);
      hitZone.position.set(0, 0.04, 0.075);
      hitZone.userData = { doorId: spec.id };
      group.add(hitZone);
      hitMeshes.push(hitZone);

      disposables.push(slabMat);

      // Crisp high-contrast brass nameplate on front of slab (z = +0.02)
      const plateTex = createBrassPlateTexture(spec.plateTitle);
      const plateMat = new THREE.MeshStandardMaterial({
        map: plateTex,
        emissive: new THREE.Color(0x523b08),
        emissiveIntensity: 0.45,
        roughness: 0.24,
        metalness: 0.35,
      });
      const plateMesh = new THREE.Mesh(plateGeo, plateMat);
      plateMesh.position.set(doorW / 2, 2.14, 0.018);
      plateMesh.userData = { doorId: spec.id };
      hinge.add(plateMesh);
      disposables.push(plateTex, plateMat);

      // Brass handle + keyhole on front face
      const handleBase = new THREE.Mesh(handleBaseGeo, brassMat);
      handleBase.position.set(doorW - 0.22, 1.28, 0.022);
      hinge.add(handleBase);

      const handlePivot = new THREE.Group();
      handlePivot.position.set(doorW - 0.22, 1.28, 0.055);
      const handleLever = new THREE.Mesh(handleLeverGeo, brassMat);
      handlePivot.add(handleLever);
      hinge.add(handlePivot);

      const keyhole = new THREE.Mesh(keyholeGeo, brassMat);
      keyhole.position.set(doorW - 0.22, 1.09, 0.015);
      hinge.add(keyhole);

      doorRigs.push({
        id: spec.id,
        index: idx,
        group,
        hinge,
        handlePivot,
        slabMat,
        baseColor,
        baseX,
        baseY,
        innerLight,
      });
    });

    // Raycasting & Pointer Parallax against static doorway colliders (zero right-side hover/click drift)
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(-99, -99);
    const parallax = { x: 0, y: 0 };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer!.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      parallax.x = profile.tier === "low" ? 0 : pointerNdc.x * 0.22;
      parallax.y = profile.tier === "low" ? 0 : pointerNdc.y * 0.08;
    };

    const pickDoorAtPointer = (clientX: number, clientY: number): DoorId | null => {
      updatePointer(clientX, clientY);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      return (hits[0]?.object?.userData?.doorId as DoorId | undefined) ?? null;
    };

    let downPoint: { x: number; y: number; doorId: DoorId | null } | null = null;
    let lastTriggerAt = 0;

    const triggerEnterSafely = (doorId: DoorId | null) => {
      if (!doorId || enteringDoorRef.current) return;
      const nowTs = performance.now();
      if (nowTs - lastTriggerAt < 250) return;
      lastTriggerAt = nowTs;
      onEnterRef.current(doorId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (enteringDoorRef.current) return;
      const hitDoorId = pickDoorAtPointer(e.clientX, e.clientY);
      renderer!.domElement.style.cursor = hitDoorId ? "pointer" : "default";
      if (hitDoorId !== activeDoorRef.current) {
        onHoverRef.current(hitDoorId);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (enteringDoorRef.current) return;
      const hitDoorId = pickDoorAtPointer(e.clientX, e.clientY) ?? activeDoorRef.current;
      downPoint = { x: e.clientX, y: e.clientY, doorId: hitDoorId };
    };

    const onPointerUp = (e: PointerEvent) => {
      if (enteringDoorRef.current || !downPoint) return;
      const dx = e.clientX - downPoint.x;
      const dy = e.clientY - downPoint.y;
      const dist = Math.hypot(dx, dy);
      const upDoor = pickDoorAtPointer(e.clientX, e.clientY) ?? downPoint.doorId;
      const targetDoor = upDoor ?? downPoint.doorId;
      downPoint = null;
      if (dist <= 14 && targetDoor) {
        triggerEnterSafely(targetDoor);
      }
    };

    const onPointerLeave = () => {
      downPoint = null;
      renderer!.domElement.style.cursor = "default";
      if (!enteringDoorRef.current && activeDoorRef.current !== null) {
        onHoverRef.current(null);
      }
    };

    const onClick = (e: MouseEvent) => {
      if (enteringDoorRef.current) return;
      const hitDoorId = pickDoorAtPointer(e.clientX, e.clientY) ?? activeDoorRef.current;
      if (hitDoorId) {
        triggerEnterSafely(hitDoorId);
      }
    };

    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointerup", onPointerUp);
    renderer.domElement.addEventListener("pointerleave", onPointerLeave);
    renderer.domElement.addEventListener("click", onClick);

    const onResize = () => {
      if (!host || !renderer) return;
      const w = host.clientWidth;
      const h = Math.max(1, host.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      const stacked = isStackedGrid();
      upperShelf.visible = stacked;
      doorRigs.forEach((rig) => {
        const next = getDoorTargetCoords(rig.index, stacked);
        rig.baseX = next.x;
        rig.baseY = next.y;
        rig.group.position.set(next.x, next.y, 0);
      });
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(host);

    // Pose-to-pose Bezier arc camera entry
    let enterProgress = 0;
    let activeEnterId: DoorId | null = null;
    let enterCurve: THREE.QuadraticBezierCurve3 | null = null;
    const curvePos = new THREE.Vector3();
    const dimColor = new THREE.Color(0x323b42);

    let rafId = 0;
    let isRunning = false;
    let isVisible = true;
    let lastTime = performance.now();

    const animate = (now: number) => {
      if (!isRunning || !renderer) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const hovered = activeDoorRef.current;
      const entering = enteringDoorRef.current;
      const focusedId = entering ?? hovered;

      if (entering && entering !== activeEnterId) {
        activeEnterId = entering;
        enterProgress = 0;
        const targetRig = doorRigs.find((r) => r.id === entering);
        if (targetRig) {
          const start = camera.position.clone();
          const mid = new THREE.Vector3(
            (start.x + targetRig.baseX) * 0.52,
            targetRig.baseY + 1.65,
            Math.max(2.0, start.z * 0.42)
          );
          const end = new THREE.Vector3(
            targetRig.baseX,
            targetRig.baseY + 1.72,
            -0.95
          );
          enterCurve = new THREE.QuadraticBezierCurve3(start, mid, end);
        }
      } else if (!entering) {
        activeEnterId = null;
        enterProgress = 0;
        enterCurve = null;
      }

      if (entering) {
        enterProgress = Math.min(1, enterProgress + dt * 1.35);
      }

      doorRigs.forEach((rig) => {
        const isEnteringThis = entering === rig.id;
        const isHoveredThis = !entering && hovered === rig.id;

        // Negative Y rotation swings the left-hinged door cleanly OUTWARD toward the viewer!
        let targetDoorAngle = 0;
        let targetHandleAngle = 0;

        if (isEnteringThis) {
          if (enterProgress < 0.16) {
            // Anticipation: brass handle depresses + tiny inward wind-up
            const t = enterProgress / 0.16;
            targetHandleAngle = -0.38 * t;
            targetDoorAngle = 0.04 * t;
          } else if (enterProgress < 0.56) {
            // Swing wide OUTWARD clear of the portal + handle spring follow-through
            const t = (enterProgress - 0.16) / 0.4;
            targetDoorAngle = 0.04 - 1.54 * (1 - Math.pow(1 - t, 3));
            targetHandleAngle = -0.38 * (1 - t);
          } else {
            targetDoorAngle = -1.5;
            targetHandleAngle = 0;
          }
        } else if (isHoveredThis) {
          // Outward preview swing (~52deg toward user)
          targetDoorAngle = -0.92;
          targetHandleAngle = -0.18;
        }

        rig.hinge.rotation.y += (targetDoorAngle - rig.hinge.rotation.y) * 0.16;
        rig.handlePivot.rotation.z +=
          (targetHandleAngle - rig.handlePivot.rotation.z) * 0.22;

        // Warm interior doorway glow when open, soft focus contrast on idle doors
        const targetLight = isEnteringThis || isHoveredThis ? 5.8 : 0;
        rig.innerLight.intensity += (targetLight - rig.innerLight.intensity) * 0.12;

        const shouldDim = Boolean(focusedId && focusedId !== rig.id);
        const targetColor = shouldDim ? dimColor : rig.baseColor;
        rig.slabMat.color.lerp(targetColor, 0.1);
      });

      if (entering && enterCurve) {
        const arcT = Math.max(0, (enterProgress - 0.16) / 0.84);
        const eased = arcT < 0.5 ? 2 * arcT * arcT : 1 - Math.pow(-2 * arcT + 2, 2) / 2;
        enterCurve.getPoint(eased, curvePos);
        camera.position.copy(curvePos);
        camera.fov = baseFov + eased * 16;
        camera.updateProjectionMatrix();

        const targetRig = doorRigs.find((r) => r.id === entering);
        if (targetRig) {
          camera.lookAt(targetRig.baseX, targetRig.baseY + 1.7, -4.5);
        }
      } else {
        if (Math.abs(camera.fov - baseFov) > 0.05) {
          camera.fov += (baseFov - camera.fov) * 0.12;
          camera.updateProjectionMatrix();
        }
        const framing = getCameraFraming();
        camera.position.x += (parallax.x - camera.position.x) * 0.07;
        camera.position.y += (framing.y + parallax.y * 0.5 - camera.position.y) * 0.07;
        camera.position.z += (framing.z - camera.position.z) * 0.08;
        camera.lookAt(0, framing.lookY, 0);
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (isRunning || !isVisible || document.hidden) return;
      isRunning = true;
      lastTime = performance.now();
      rafId = requestAnimationFrame(animate);
    };
    const stopLoop = () => {
      if (!isRunning) return;
      isRunning = false;
      cancelAnimationFrame(rafId);
    };

    renderer.render(scene, camera);
    if (!profile.reducedMotion) {
      startLoop();
    }

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible && !profile.reducedMotion) startLoop();
        else stopLoop();
      },
      { rootMargin: "200px" }
    );
    io.observe(host);

    const onVisChange = () => {
      if (document.hidden) stopLoop();
      else if (!profile.reducedMotion) startLoop();
    };
    document.addEventListener("visibilitychange", onVisChange);

    return () => {
      stopLoop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisChange);
      if (renderer) {
        renderer.domElement.removeEventListener("pointermove", onPointerMove);
        renderer.domElement.removeEventListener("pointerdown", onPointerDown);
        renderer.domElement.removeEventListener("pointerup", onPointerUp);
        renderer.domElement.removeEventListener("pointerleave", onPointerLeave);
        renderer.domElement.removeEventListener("click", onClick);
        renderer.dispose();
        renderer.domElement.remove();
      }
      disposables.forEach((d) => d.dispose());
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-5xl mx-auto px-4 py-10">
        {DOORS.map((door) => (
          <button
            key={door.id}
            type="button"
            onClick={() => onEnterDoor(door.id)}
            style={{ backgroundColor: door.colorHex }}
            className="h-80 rounded-t-full border-4 border-[#3b444b] flex flex-col items-center justify-center p-4 text-white shadow-2xl hover:-translate-y-2 transition-transform"
          >
            <span className="px-3.5 py-2 rounded bg-[#f0c857] text-[#140e02] text-xs font-extrabold uppercase tracking-wider whitespace-pre-line">
              {door.plateTitle}
            </span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      className="w-full h-[64dvh] sm:h-[68vh] lg:h-[76vh] min-h-[440px] max-h-[860px] relative"
    />
  );
}
