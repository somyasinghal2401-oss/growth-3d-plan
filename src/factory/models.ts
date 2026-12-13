import * as THREE from 'three';
import type { FactoryTextureSet } from './textures';

export interface AnimatedGear {
  mesh: THREE.Group;
  speed: number;
  axis: 'x' | 'y' | 'z';
}

export interface AnimatedWorker {
  group: THREE.Group;
  head: THREE.Mesh;
  rightArm: THREE.Group;
  phaseOffset: number;
}

export interface BeltProductItem {
  group: THREE.Group;
  offsetAlongBelt: number;
  productType: 'leg' | 'bracket' | 'clip';
}

export interface RoboticArmRig {
  baseTurret: THREE.Group;
  lowerArm: THREE.Group;
  upperArm: THREE.Group;
  phaseOffset: number;
}

export interface DispatchBoxRig {
  mesh: THREE.Group;
  phaseOffset: number;
}

export interface FactoryRigHandles {
  root: THREE.Group;
  doorLeft: THREE.Group;
  doorRight: THREE.Group;
  bayLightMaterials: THREE.MeshStandardMaterial[];
  bayLights: THREE.PointLight[];
  gears: AnimatedGear[];
  workers: AnimatedWorker[];
  beltProducts: BeltProductItem[];
  qcScanner: THREE.Group;
  qcProgressBars: THREE.Mesh[];
  robotArms: RoboticArmRig[];
  dispatchBoxes: DispatchBoxRig[];
  truckGroup: THREE.Group;
  stationBeacons: THREE.MeshStandardMaterial[];
}

function createMaterialLibrary(tex: FactoryTextureSet) {
  return {
    concrete: new THREE.MeshStandardMaterial({
      map: tex.concreteFloor,
      roughness: 0.88,
      metalness: 0.04,
    }),
    darkSteel: new THREE.MeshStandardMaterial({
      color: 0x252d38,
      roughness: 0.42,
      metalness: 0.82,
    }),
    brushedSteel: new THREE.MeshStandardMaterial({
      map: tex.brushedSteel,
      roughness: 0.36,
      metalness: 0.85,
    }),
    chrome: new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.16,
      metalness: 0.94,
    }),
    safetyYellow: new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      roughness: 0.38,
      metalness: 0.12,
    }),
    hazard: new THREE.MeshStandardMaterial({
      map: tex.hazardStripe,
      roughness: 0.55,
      metalness: 0.08,
    }),
    electricBlue: new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.45,
      roughness: 0.28,
      metalness: 0.2,
    }),
    cyanGlow: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.1,
      roughness: 0.15,
      metalness: 0.1,
      transparent: true,
      opacity: 0.82,
    }),
    belt: new THREE.MeshStandardMaterial({
      map: tex.conveyorBelt,
      roughness: 0.78,
      metalness: 0.08,
    }),
    doorMat: new THREE.MeshStandardMaterial({
      map: tex.corrugatedDoor,
      roughness: 0.48,
      metalness: 0.65,
    }),
    cardboard: new THREE.MeshStandardMaterial({
      color: 0xc29563,
      roughness: 0.86,
      metalness: 0.02,
    }),
    plasticBlack: new THREE.MeshStandardMaterial({
      color: 0x171a21,
      roughness: 0.45,
      metalness: 0.08,
    }),
    plasticIvory: new THREE.MeshStandardMaterial({
      color: 0xf1ede4,
      roughness: 0.42,
      metalness: 0.05,
    }),
    skin: new THREE.MeshStandardMaterial({
      color: 0xd99b72,
      roughness: 0.72,
      metalness: 0.02,
    }),
    workPants: new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.85,
      metalness: 0.04,
    }),
    brandOrange: new THREE.MeshStandardMaterial({
      color: 0xf58220,
      roughness: 0.36,
      metalness: 0.18,
    }),
  };
}

type Mats = ReturnType<typeof createMaterialLibrary>;

function createGearAssembly(
  mats: Mats,
  radius: number,
  teethCount: number,
  thickness: number
): THREE.Group {
  const gear = new THREE.Group();
  const rim = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.82, radius * 0.82, thickness, 20),
    mats.chrome
  );
  rim.rotation.x = Math.PI / 2;
  gear.add(rim);

  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.28, radius * 0.28, thickness * 1.45, 16),
    mats.safetyYellow
  );
  hub.rotation.x = Math.PI / 2;
  gear.add(hub);

  const toothGeo = new THREE.BoxGeometry(radius * 0.26, radius * 0.26, thickness * 0.92);
  for (let i = 0; i < teethCount; i++) {
    const angle = (i / teethCount) * Math.PI * 2;
    const tooth = new THREE.Mesh(toothGeo, mats.darkSteel);
    tooth.position.set(Math.cos(angle) * radius * 0.88, Math.sin(angle) * radius * 0.88, 0);
    tooth.rotation.z = angle;
    gear.add(tooth);
  }
  return gear;
}

function createFactoryWorker(
  mats: Mats,
  vestColor: 'yellow' | 'blue' = 'yellow',
  phaseOffset = 0
): AnimatedWorker {
  const group = new THREE.Group();
  const vestMat = vestColor === 'yellow' ? mats.safetyYellow : mats.electricBlue;

  // Boots + legs (pivot y=0)
  const bootGeo = new THREE.BoxGeometry(0.18, 0.14, 0.28);
  const legGeo = new THREE.CylinderGeometry(0.085, 0.075, 0.68, 10);
  [-0.12, 0.12].forEach((lx) => {
    const boot = new THREE.Mesh(bootGeo, mats.plasticBlack);
    boot.position.set(lx, 0.07, 0.03);
    boot.castShadow = true;
    group.add(boot);

    const leg = new THREE.Mesh(legGeo, mats.workPants);
    leg.position.set(lx, 0.48, 0);
    leg.castShadow = true;
    group.add(leg);
  });

  // High-visibility safety torso
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.56, 0.28), vestMat);
  torso.position.set(0, 1.08, 0);
  torso.castShadow = true;
  group.add(torso);

  // Reflective safety band across torso
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.08, 0.3), mats.chrome);
  stripe.position.set(0, 1.05, 0);
  group.add(stripe);

  // Left arm (steady)
  const leftArm = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.055, 0.52, 8), vestMat);
  leftArm.position.set(-0.3, 1.06, 0.06);
  leftArm.rotation.x = -0.35;
  group.add(leftArm);

  // Right arm (articulated pivot at shoulder)
  const rightArm = new THREE.Group();
  rightArm.position.set(0.3, 1.28, 0);
  const rightSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.055, 0.5, 8), vestMat);
  rightSleeve.position.set(0, -0.22, 0.1);
  rightSleeve.rotation.x = -0.55;
  rightArm.add(rightSleeve);
  const hand = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), mats.skin);
  hand.position.set(0, -0.42, 0.24);
  rightArm.add(hand);
  group.add(rightArm);

  // Head + Industrial Safety Hard Hat
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 12), mats.skin);
  head.position.set(0, 1.52, 0);
  head.castShadow = true;
  group.add(head);

  const helmet = new THREE.Mesh(
    new THREE.SphereGeometry(0.175, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
    mats.safetyYellow
  );
  helmet.position.set(0, 1.55, 0);
  group.add(helmet);

  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.025, 14), mats.safetyYellow);
  brim.position.set(0, 1.56, 0.03);
  group.add(brim);

  return { group, head, rightArm, phaseOffset };
}

function createHardwareProduct(
  mats: Mats,
  type: 'leg' | 'bracket' | 'clip'
): THREE.Group {
  const g = new THREE.Group();
  if (type === 'leg') {
    // Black Adjustable Furniture Leg
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.42), mats.plasticBlack);
    plate.position.y = 0.56;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.44, 16), mats.plasticBlack);
    shaft.position.y = 0.34;
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.08, 16), mats.darkSteel);
    collar.position.y = 0.16;
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.21, 0.11, 16), mats.plasticBlack);
    foot.position.y = 0.055;
    g.add(plate, shaft, collar, foot);
  } else if (type === 'bracket') {
    // Ivory Plastic Furniture Fixing Bracket
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.07, 0.36), mats.plasticIvory);
    base.position.y = 0.035;
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.42, 0.36), mats.plasticIvory);
    wall.position.set(-0.195, 0.24, 0);
    const gusset = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.08), mats.plasticIvory);
    gusset.position.set(-0.04, 0.21, 0);
    gusset.rotation.z = Math.PI / 4;
    const boss = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.09, 12), mats.chrome);
    boss.position.set(0.1, 0.06, 0);
    g.add(base, wall, gusset, boss);
  } else {
    // White Nail Cable Clip + Chrome Steel Nail
    const saddle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.22, 16, 1, false, 0, Math.PI),
      mats.plasticIvory
    );
    saddle.rotation.z = Math.PI / 2;
    saddle.rotation.y = Math.PI / 2;
    saddle.position.set(-0.06, 0.14, 0);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.08, 0.24), mats.plasticIvory);
    foot.position.y = 0.04;
    const nailShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.02, 0.46, 10), mats.chrome);
    nailShaft.position.set(0.12, 0.24, 0);
    const nailHead = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.025, 12), mats.chrome);
    nailHead.position.set(0.12, 0.47, 0);
    g.add(saddle, foot, nailShaft, nailHead);
  }
  g.traverse((obj) => {
    if (obj instanceof THREE.Mesh) obj.castShadow = true;
  });
  return g;
}

function createInjectionMoldingMachine(
  mats: Mats,
  gearsOut: AnimatedGear[],
  direction: 1 | -1
): THREE.Group {
  const machine = new THREE.Group();

  // Heavy industrial plinth
  const base = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.85, 2.2), mats.darkSteel);
  base.position.y = 0.425;
  base.castShadow = true;
  base.receiveShadow = true;
  machine.add(base);

  // Main brushed-steel clamping housing
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.8, 1.9), mats.brushedSteel);
  body.position.set(-0.7, 1.75, 0);
  body.castShadow = true;
  machine.add(body);

  // Electric blue safety door frame & window
  const guard = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.25, 0.12), mats.safetyYellow);
  guard.position.set(-0.7, 1.75, 0.98 * direction);
  machine.add(guard);

  const windowPane = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.85, 0.15), mats.electricBlue);
  windowPane.position.set(-0.7, 1.75, 0.99 * direction);
  machine.add(windowPane);

  // Injection barrel & tie bars
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.85, 16), mats.chrome);
  barrel.rotation.z = Math.PI / 2;
  barrel.position.set(1.05, 1.55, 0);
  barrel.castShadow = true;
  machine.add(barrel);

  // Material hopper funnel
  const hopperNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.18, 0.75, 16), mats.chrome);
  hopperNeck.position.set(1.25, 2.25, 0);
  machine.add(hopperNeck);

  const hopperTop = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.45, 0.35, 16), mats.safetyYellow);
  hopperTop.position.set(1.25, 2.75, 0);
  machine.add(hopperTop);

  // Rotating drive gears mounted on machine side
  const mainGear = createGearAssembly(mats, 0.56, 12, 0.16);
  mainGear.position.set(-1.1, 1.45, 1.08 * direction);
  machine.add(mainGear);
  gearsOut.push({ mesh: mainGear, speed: 1.5, axis: 'z' });

  const pinGear = createGearAssembly(mats, 0.34, 8, 0.16);
  pinGear.position.set(-0.22, 1.98, 1.08 * direction);
  machine.add(pinGear);
  gearsOut.push({ mesh: pinGear, speed: -2.4, axis: 'z' });

  return machine;
}

function createRoboticArm(mats: Mats, phaseOffset: number): RoboticArmRig {
  const root = new THREE.Group();

  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.68, 0.65, 16), mats.darkSteel);
  pedestal.position.y = 0.325;
  pedestal.castShadow = true;
  root.add(pedestal);

  const baseTurret = new THREE.Group();
  baseTurret.position.y = 0.65;
  root.add(baseTurret);

  const turretHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.48, 16), mats.safetyYellow);
  turretHousing.position.y = 0.24;
  baseTurret.add(turretHousing);

  const lowerArm = new THREE.Group();
  lowerArm.position.set(0, 0.44, 0);
  baseTurret.add(lowerArm);

  const lowerBeam = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.65, 0.26), mats.safetyYellow);
  lowerBeam.position.y = 0.82;
  lowerBeam.castShadow = true;
  lowerArm.add(lowerBeam);

  const elbowJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.36, 14), mats.darkSteel);
  elbowJoint.rotation.x = Math.PI / 2;
  elbowJoint.position.y = 1.65;
  lowerArm.add(elbowJoint);

  const upperArm = new THREE.Group();
  upperArm.position.y = 1.65;
  lowerArm.add(upperArm);

  const upperBeam = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.35, 0.2), mats.chrome);
  upperBeam.position.y = 0.68;
  upperBeam.castShadow = true;
  upperArm.add(upperBeam);

  const gripperBase = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.26), mats.electricBlue);
  gripperBase.position.y = 1.38;
  upperArm.add(gripperBase);

  const jawL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, 0.18), mats.darkSteel);
  jawL.position.set(-0.14, 1.52, 0);
  const jawR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, 0.18), mats.darkSteel);
  jawR.position.set(0.14, 1.52, 0);
  upperArm.add(jawL, jawR);

  return {
    // Store root on baseTurret's parent when placing
    baseTurret: root,
    lowerArm,
    upperArm,
    phaseOffset,
  };
}

function createWarehouseRack(mats: Mats): THREE.Group {
  const rack = new THREE.Group();
  const postGeo = new THREE.BoxGeometry(0.14, 5.2, 0.14);
  [
    [-2.0, -0.75],
    [2.0, -0.75],
    [-2.0, 0.75],
    [2.0, 0.75],
  ].forEach(([px, pz]) => {
    const post = new THREE.Mesh(postGeo, mats.electricBlue);
    post.position.set(px, 2.6, pz);
    post.castShadow = true;
    rack.add(post);
  });

  [1.2, 2.8, 4.4].forEach((shelfY) => {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.12, 1.65), mats.brandOrange);
    beam.position.set(0, shelfY, 0);
    beam.castShadow = true;
    rack.add(beam);

    // Pallet cartons on shelf
    [-1.2, 0, 1.2].forEach((cx, idx) => {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.92, 0.78 + (idx % 2) * 0.18, 1.15),
        mats.cardboard
      );
      box.position.set(cx, shelfY + 0.45, 0);
      box.castShadow = true;
      rack.add(box);
    });
  });
  return rack;
}

function createDeliveryTruck(mats: Mats, tex: FactoryTextureSet): THREE.Group {
  const truck = new THREE.Group();

  // Chassis frame
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.35, 2.3), mats.darkSteel);
  chassis.position.set(0, 0.65, 0);
  chassis.castShadow = true;
  truck.add(chassis);

  // Cargo box with branded Aggarwal Trading graphic panel
  const cargoMat = [
    mats.plasticIvory,
    mats.plasticIvory,
    mats.plasticIvory,
    mats.darkSteel,
    new THREE.MeshStandardMaterial({ map: tex.truckSide, roughness: 0.45, metalness: 0.08 }),
    new THREE.MeshStandardMaterial({ map: tex.truckSide, roughness: 0.45, metalness: 0.08 }),
  ];
  const cargoBox = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.65, 2.45), cargoMat);
  cargoBox.position.set(-0.9, 2.15, 0);
  cargoBox.castShadow = true;
  truck.add(cargoBox);

  // Cab body
  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.05, 2.3), mats.electricBlue);
  cab.position.set(2.38, 1.85, 0);
  cab.castShadow = true;
  truck.add(cab);

  const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.85, 1.95), mats.cyanGlow);
  windshield.position.set(3.23, 2.25, 0);
  truck.add(windshield);

  // 6 Wheels (3 axles)
  const tireGeo = new THREE.CylinderGeometry(0.52, 0.52, 0.36, 18);
  const rimGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.38, 12);
  [-2.2, -0.7, 2.25].forEach((wx) => {
    [-1.12, 1.12].forEach((wz) => {
      const tire = new THREE.Mesh(tireGeo, mats.plasticBlack);
      tire.rotation.x = Math.PI / 2;
      tire.position.set(wx, 0.52, wz);
      tire.castShadow = true;
      truck.add(tire);

      const rim = new THREE.Mesh(rimGeo, mats.chrome);
      rim.rotation.x = Math.PI / 2;
      rim.position.set(wx, 0.52, wz);
      truck.add(rim);
    });
  });

  return truck;
}

export function buildGrowthFactory(
  tex: FactoryTextureSet,
  enablePointLights: boolean
): FactoryRigHandles {
  const root = new THREE.Group();
  const mats = createMaterialLibrary(tex);

  const gears: AnimatedGear[] = [];
  const workers: AnimatedWorker[] = [];
  const beltProducts: BeltProductItem[] = [];
  const robotArms: RoboticArmRig[] = [];
  const dispatchBoxes: DispatchBoxRig[] = [];
  const bayLightMaterials: THREE.MeshStandardMaterial[] = [];
  const bayLights: THREE.PointLight[] = [];
  const qcProgressBars: THREE.Mesh[] = [];
  const stationBeacons: THREE.MeshStandardMaterial[] = [];

  // 1. Concrete Factory Floor & Safety Apron
  const floor = new THREE.Mesh(new THREE.BoxGeometry(74, 0.4, 42), mats.concrete);
  floor.position.set(0, -0.2, 0);
  floor.receiveShadow = true;
  root.add(floor);

  const safetyLane = new THREE.Mesh(new THREE.PlaneGeometry(54, 4.6), mats.hazard);
  safetyLane.rotation.x = -Math.PI / 2;
  safetyLane.position.set(1.5, 0.015, 2.0);
  safetyLane.receiveShadow = true;
  root.add(safetyLane);

  const walkwayStrip = new THREE.Mesh(new THREE.PlaneGeometry(54, 3.6), mats.darkSteel);
  walkwayStrip.rotation.x = -Math.PI / 2;
  walkwayStrip.position.set(1.5, 0.02, 2.0);
  walkwayStrip.receiveShadow = true;
  root.add(walkwayStrip);

  // 2. Industrial Structural Wall Frame & Scene 1 Opening Hangar Portal (x = -28)
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(64, 11.5, 0.5), mats.darkSteel);
  backWall.position.set(2, 5.75, -16.5);
  backWall.receiveShadow = true;
  root.add(backWall);

  // Front hangar frame columns & portal header
  const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(1.4, 11.5, 10.5), mats.darkSteel);
  leftPillar.position.set(-28.5, 5.75, -11.2);
  const rightPillar = new THREE.Mesh(new THREE.BoxGeometry(1.4, 11.5, 10.5), mats.darkSteel);
  rightPillar.position.set(-28.5, 5.75, 11.5);
  const portalHeader = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3.6, 33.2), mats.darkSteel);
  portalHeader.position.set(-28.5, 9.7, 0.15);
  root.add(leftPillar, rightPillar, portalHeader);

  // Brand Portal Signboard above entrance doors
  const portalSignMat = new THREE.MeshStandardMaterial({
    map: tex.brandPortalSign,
    roughness: 0.35,
    metalness: 0.15,
    emissive: 0x1e293b,
    emissiveIntensity: 0.35,
  });
  const signPlane = new THREE.Mesh(new THREE.PlaneGeometry(12.2, 2.9), portalSignMat);
  signPlane.position.set(-29.42, 9.65, 0.15);
  signPlane.rotation.y = -Math.PI / 2;
  root.add(signPlane);

  // Animated Sliding Industrial Hangar Doors (Scene 1)
  const doorLeft = new THREE.Group();
  doorLeft.position.set(-28.5, 0, -2.95);
  const doorLeftPanel = new THREE.Mesh(new THREE.BoxGeometry(0.45, 7.9, 5.95), mats.doorMat);
  doorLeftPanel.position.y = 3.95;
  doorLeftPanel.castShadow = true;
  doorLeft.add(doorLeftPanel);
  root.add(doorLeft);

  const doorRight = new THREE.Group();
  doorRight.position.set(-28.5, 0, 2.95);
  const doorRightPanel = new THREE.Mesh(new THREE.BoxGeometry(0.45, 7.9, 5.95), mats.doorMat);
  doorRightPanel.position.y = 3.95;
  doorRightPanel.castShadow = true;
  doorRight.add(doorRightPanel);
  root.add(doorRight);

  // Overhead Steel Trusses + 6 Sequential High-Bay Lights
  const bayPositionsX = [-22, -14, -4, 5, 14, 23];
  bayPositionsX.forEach((bx) => {
    const truss = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.55, 28), mats.darkSteel);
    truss.position.set(bx, 11.2, -1.5);
    root.add(truss);

    const lampMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.0,
      roughness: 0.25,
    });
    bayLightMaterials.push(lampMat);

    const lampHood = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.28, 1.1), mats.brushedSteel);
    lampHood.position.set(bx, 10.75, 2.0);
    root.add(lampHood);

    const lampLens = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.12, 0.85), lampMat);
    lampLens.position.set(bx, 10.58, 2.0);
    root.add(lampLens);

    if (enablePointLights) {
      const pt = new THREE.PointLight(0x93c5fd, 0, 22, 1.6);
      pt.position.set(bx, 9.8, 2.0);
      root.add(pt);
      bayLights.push(pt);
    }
  });

  // 3. Central Continuous Conveyor Belt System (x = -23.5 to +22.5, z = 2.0)
  const beltLength = 46;
  const beltFrame = new THREE.Mesh(new THREE.BoxGeometry(beltLength, 0.24, 1.75), mats.brushedSteel);
  beltFrame.position.set(-0.5, 1.05, 2.0);
  beltFrame.castShadow = true;
  beltFrame.receiveShadow = true;
  root.add(beltFrame);

  const beltTop = new THREE.Mesh(new THREE.BoxGeometry(beltLength - 0.3, 0.08, 1.42), mats.belt);
  beltTop.position.set(-0.5, 1.2, 2.0);
  beltTop.receiveShadow = true;
  root.add(beltTop);

  // Conveyor support legs & drive rollers
  for (let x = -22.5; x <= 21.5; x += 4.4) {
    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.0, 0.14), mats.darkSteel);
    legL.position.set(x, 0.5, 1.25);
    const legR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.0, 0.14), mats.darkSteel);
    legR.position.set(x, 0.5, 2.75);
    root.add(legL, legR);

    const rollerGear = createGearAssembly(mats, 0.24, 8, 0.1);
    rollerGear.position.set(x, 1.05, 2.95);
    root.add(rollerGear);
    gears.push({ mesh: rollerGear, speed: 2.0, axis: 'z' });
  }

  // Hardware Products travelling continuously along conveyor belt
  const types: Array<'leg' | 'bracket' | 'clip'> = ['leg', 'bracket', 'clip'];
  for (let i = 0; i < 15; i++) {
    const pType = types[i % 3];
    const prod = createHardwareProduct(mats, pType);
    prod.position.set(-22 + i * 3.0, 1.25, 2.0);
    root.add(prod);
    beltProducts.push({
      group: prod,
      offsetAlongBelt: i / 15,
      productType: pType,
    });
  }

  // Station Beacon Arches along the 3 departments (15 stations total)
  const allStationXs = [
    -21.5, -18.0, -14.5, -11.0, -7.5, // Production
    -4.2, -1.3, 1.6, 4.5, 7.4, // QC
    10.8, 14.0, 17.2, 20.5, 24.2, // Dispatch
  ];
  allStationXs.forEach((sx, idx) => {
    const archGroup = new THREE.Group();
    archGroup.position.set(sx, 0, 2.0);

    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 3.6, 10), mats.darkSteel);
    post.position.set(0, 1.8, -1.15);
    archGroup.add(post);

    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 1.15), mats.darkSteel);
    arm.position.set(0, 3.55, -0.6);
    archGroup.add(arm);

    const beaconMat = new THREE.MeshStandardMaterial({
      color: idx < 5 ? 0xfacc15 : idx < 10 ? 0x38bdf8 : 0xf58220,
      emissive: idx < 5 ? 0xeab308 : idx < 10 ? 0x2563eb : 0xf58220,
      emissiveIntensity: 0.65,
      roughness: 0.25,
    });
    stationBeacons.push(beaconMat);

    const beacon = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.22, 0.22), beaconMat);
    beacon.position.set(0, 3.55, 0);
    archGroup.add(beacon);

    root.add(archGroup);
  });

  // 4. SCENE 2: Production Department (Days 1-30) — Injection Molding Machines + Safety Workers
  const molder1 = createInjectionMoldingMachine(mats, gears, 1);
  molder1.position.set(-18.5, 0, -2.5);
  root.add(molder1);

  const molder2 = createInjectionMoldingMachine(mats, gears, -1);
  molder2.position.set(-10.5, 0, 6.2);
  root.add(molder2);

  const prodWorker1 = createFactoryWorker(mats, 'yellow', 0.2);
  prodWorker1.group.position.set(-16.2, 0, 0.35);
  prodWorker1.group.rotation.y = 0.25;
  root.add(prodWorker1.group);
  workers.push(prodWorker1);

  const prodWorker2 = createFactoryWorker(mats, 'yellow', 1.8);
  prodWorker2.group.position.set(-11.8, 0, 3.85);
  prodWorker2.group.rotation.y = Math.PI - 0.3;
  root.add(prodWorker2.group);
  workers.push(prodWorker2);

  // 5. SCENE 3: Quality Control Department (Days 31-60) — Optical Scan Gantry & Monitors
  const qcBay = new THREE.Group();
  qcBay.position.set(1.6, 0, 2.0);

  const qcPlinth = new THREE.Mesh(new THREE.BoxGeometry(12.6, 0.16, 6.8), mats.darkSteel);
  qcPlinth.position.set(0, 0.08, 0);
  qcPlinth.receiveShadow = true;
  qcBay.add(qcPlinth);

  // Optical Scanning Tunnel Frame
  [-2.6, 2.6].forEach((ox) => {
    const legA = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.2, 0.24), mats.chrome);
    legA.position.set(ox, 1.6, -1.2);
    const legB = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.2, 0.24), mats.chrome);
    legB.position.set(ox, 1.6, 1.2);
    qcBay.add(legA, legB);
  });
  const tunnelRoof = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.32, 2.7), mats.darkSteel);
  tunnelRoof.position.set(0, 3.15, 0);
  qcBay.add(tunnelRoof);

  // Animated Electric-Blue Laser Scan Curtain
  const qcScanner = new THREE.Group();
  const scanBeam = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.65, 2.1), mats.cyanGlow);
  scanBeam.position.set(0, 2.1, 0);
  qcScanner.add(scanBeam);
  const scanBar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 2.3), mats.electricBlue);
  scanBar.position.set(0, 2.95, 0);
  qcScanner.add(scanBar);
  qcBay.add(qcScanner);

  // QC Digital Monitors & Progress Bars
  const qcScreenMat = new THREE.MeshStandardMaterial({
    map: tex.qcMonitor,
    emissive: 0x1d4ed8,
    emissiveMap: tex.qcMonitor,
    emissiveIntensity: 0.75,
    roughness: 0.25,
  });
  [-2.2, 2.4].forEach((mx) => {
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 1.35, 10), mats.darkSteel);
    stand.position.set(mx, 0.68, -2.45);
    qcBay.add(stand);

    const bezel = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.15, 0.12), mats.darkSteel);
    bezel.position.set(mx, 1.65, -2.45);
    qcBay.add(bezel);

    const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.95), qcScreenMat);
    screen.position.set(mx, 1.65, -2.38);
    qcBay.add(screen);

    const progBar = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.16, 0.08), mats.cyanGlow);
    progBar.position.set(mx, 2.45, -2.4);
    qcBay.add(progBar);
    qcProgressBars.push(progBar);
  });

  root.add(qcBay);

  const qcWorker1 = createFactoryWorker(mats, 'blue', 0.9);
  qcWorker1.group.position.set(-0.6, 0, -0.15);
  qcWorker1.group.rotation.y = 0.2;
  root.add(qcWorker1.group);
  workers.push(qcWorker1);

  const qcWorker2 = createFactoryWorker(mats, 'blue', 2.4);
  qcWorker2.group.position.set(4.1, 0, 3.9);
  qcWorker2.group.rotation.y = Math.PI + 0.15;
  root.add(qcWorker2.group);
  workers.push(qcWorker2);

  // 6. SCENE 4: Packaging & Dispatch (Days 61-90) — Robotic Arms, Warehouse Shelves & Delivery Truck
  const arm1 = createRoboticArm(mats, 0);
  arm1.baseTurret.position.set(13.2, 0, -0.4);
  root.add(arm1.baseTurret);
  robotArms.push(arm1);

  const arm2 = createRoboticArm(mats, Math.PI * 0.85);
  arm2.baseTurret.position.set(18.5, 0, 4.35);
  arm2.baseTurret.rotation.y = Math.PI;
  root.add(arm2.baseTurret);
  robotArms.push(arm2);

  // Warehouse Shelving Racks
  const rack1 = createWarehouseRack(mats);
  rack1.position.set(14.5, 0, -6.2);
  root.add(rack1);

  const rack2 = createWarehouseRack(mats);
  rack2.position.set(20.2, 0, -6.2);
  root.add(rack2);

  const dispatchWorker = createFactoryWorker(mats, 'yellow', 1.2);
  dispatchWorker.group.position.set(16.8, 0, -3.5);
  dispatchWorker.group.rotation.y = 0.4;
  root.add(dispatchWorker.group);
  workers.push(dispatchWorker);

  // Dispatch cartons gliding off belt into truck bay
  for (let i = 0; i < 4; i++) {
    const boxGrp = new THREE.Group();
    const carton = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.75, 0.95), mats.cardboard);
    carton.position.y = 0.375;
    carton.castShadow = true;
    const tape = new THREE.Mesh(new THREE.BoxGeometry(0.97, 0.1, 0.22), mats.safetyYellow);
    tape.position.y = 0.72;
    boxGrp.add(carton, tape);
    boxGrp.position.set(19.5 + i * 1.4, 1.25, 2.0);
    root.add(boxGrp);
    dispatchBoxes.push({ mesh: boxGrp, phaseOffset: i * 0.25 });
  }

  // Delivery Truck parked at Loading Dock (x = 26.8, z = 2.0)
  const truckGroup = createDeliveryTruck(mats, tex);
  truckGroup.position.set(27.5, 0, 2.0);
  root.add(truckGroup);

  // 7. SCENE 5: Factory Control Room (North Alcove x = 1.5, z = -11.5)
  const controlRoom = new THREE.Group();
  controlRoom.position.set(1.5, 0, -11.5);

  const deck = new THREE.Mesh(new THREE.BoxGeometry(15.5, 0.65, 6.8), mats.darkSteel);
  deck.position.set(0, 0.325, 0);
  deck.receiveShadow = true;
  controlRoom.add(deck);

  // Safety yellow perimeter edge trim
  const deckTrim = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.12, 6.9), mats.safetyYellow);
  deckTrim.position.set(0, 0.64, 0);
  controlRoom.add(deckTrim);

  // Curved / Wide Industrial Telemetry Wall
  const ctrlScreenMat = new THREE.MeshStandardMaterial({
    map: tex.controlWall,
    emissive: 0x1e3a8a,
    emissiveMap: tex.controlWall,
    emissiveIntensity: 0.85,
    roughness: 0.2,
  });
  const wallHousing = new THREE.Mesh(new THREE.BoxGeometry(12.2, 4.4, 0.35), mats.darkSteel);
  wallHousing.position.set(0, 3.05, -2.55);
  controlRoom.add(wallHousing);

  const wallDisplay = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 4.0), ctrlScreenMat);
  wallDisplay.position.set(0, 3.05, -2.36);
  controlRoom.add(wallDisplay);

  // Operations Console Desk & Central Table
  const desk = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.05, 1.45), mats.brushedSteel);
  desk.position.set(0, 1.15, -0.35);
  desk.castShadow = true;
  controlRoom.add(desk);

  const consoleStrip = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.12, 0.55), mats.cyanGlow);
  consoleStrip.position.set(0, 1.7, -0.35);
  controlRoom.add(consoleStrip);

  const ctrlWorker1 = createFactoryWorker(mats, 'blue', 0.5);
  ctrlWorker1.group.position.set(-2.2, 0.65, 0.9);
  ctrlWorker1.group.rotation.y = Math.PI;
  controlRoom.add(ctrlWorker1.group);
  workers.push(ctrlWorker1);

  const ctrlWorker2 = createFactoryWorker(mats, 'blue', 2.1);
  ctrlWorker2.group.position.set(2.1, 0.65, 0.9);
  ctrlWorker2.group.rotation.y = Math.PI;
  controlRoom.add(ctrlWorker2.group);
  workers.push(ctrlWorker2);

  root.add(controlRoom);

  return {
    root,
    doorLeft,
    doorRight,
    bayLightMaterials,
    bayLights,
    gears,
    workers,
    beltProducts,
    qcScanner,
    qcProgressBars,
    robotArms,
    dispatchBoxes,
    truckGroup,
    stationBeacons,
  };
}
