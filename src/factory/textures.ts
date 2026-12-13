import * as THREE from 'three';

export interface FactoryTextureSet {
  concreteFloor: THREE.CanvasTexture;
  hazardStripe: THREE.CanvasTexture;
  conveyorBelt: THREE.CanvasTexture;
  brushedSteel: THREE.CanvasTexture;
  corrugatedDoor: THREE.CanvasTexture;
  qcMonitor: THREE.CanvasTexture;
  controlWall: THREE.CanvasTexture;
  brandPortalSign: THREE.CanvasTexture;
  truckSide: THREE.CanvasTexture;
  dispose: () => void;
}

function makeCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  maxAniso: number,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, Math.max(1, maxAniso));
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

export function createFactoryTextures(maxAniso: number): FactoryTextureSet {
  // 1. Concrete Factory Floor Slab with subtle expansion joints & aggregate speckle
  const [floorC, floorCtx] = makeCanvas(512, 512);
  floorCtx.fillStyle = '#CBD5E1';
  floorCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2400; i++) {
    const x = (i * 73) % 512;
    const y = (i * 137) % 512;
    floorCtx.fillStyle = i % 2 === 0 ? 'rgba(15,20,27,0.045)' : 'rgba(255,255,255,0.12)';
    floorCtx.fillRect(x, y, 2, 2);
  }
  floorCtx.strokeStyle = 'rgba(51,65,85,0.22)';
  floorCtx.lineWidth = 3;
  floorCtx.strokeRect(1.5, 1.5, 509, 509);
  floorCtx.beginPath();
  floorCtx.moveTo(256, 0);
  floorCtx.lineTo(256, 512);
  floorCtx.moveTo(0, 256);
  floorCtx.lineTo(512, 256);
  floorCtx.stroke();
  const concreteFloor = finalizeTexture(floorC, maxAniso, 16, 10);

  // 2. Safety Yellow & Graphite Diagonal Hazard Striping
  const [hazC, hazCtx] = makeCanvas(256, 256);
  hazCtx.fillStyle = '#FACC15';
  hazCtx.fillRect(0, 0, 256, 256);
  hazCtx.fillStyle = '#111827';
  for (let i = -256; i < 512; i += 64) {
    hazCtx.beginPath();
    hazCtx.moveTo(i, 0);
    hazCtx.lineTo(i + 32, 0);
    hazCtx.lineTo(i - 224, 256);
    hazCtx.lineTo(i - 256, 256);
    hazCtx.closePath();
    hazCtx.fill();
  }
  const hazardStripe = finalizeTexture(hazC, maxAniso, 14, 1);

  // 3. Conveyor Belt Rubber Tread
  const [beltC, beltCtx] = makeCanvas(256, 128);
  beltCtx.fillStyle = '#1E2530';
  beltCtx.fillRect(0, 0, 256, 128);
  for (let x = 0; x < 256; x += 32) {
    beltCtx.fillStyle = '#2B3544';
    beltCtx.fillRect(x, 6, 14, 116);
    beltCtx.fillStyle = '#38BDF8';
    beltCtx.fillRect(x + 14, 18, 2, 92);
  }
  const conveyorBelt = finalizeTexture(beltC, maxAniso, 18, 1);
  conveyorBelt.wrapS = THREE.RepeatWrapping;
  conveyorBelt.wrapT = THREE.RepeatWrapping;

  // 4. Brushed Steel Panel
  const [steelC, steelCtx] = makeCanvas(256, 256);
  steelCtx.fillStyle = '#475569';
  steelCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 4) {
    steelCtx.fillStyle = y % 8 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)';
    steelCtx.fillRect(0, y, 256, 2);
  }
  steelCtx.strokeStyle = 'rgba(15,20,27,0.35)';
  steelCtx.lineWidth = 4;
  steelCtx.strokeRect(4, 4, 248, 248);
  const brushedSteel = finalizeTexture(steelC, maxAniso, 2, 2);

  // 5. Corrugated Industrial Hangar Door
  const [doorC, doorCtx] = makeCanvas(512, 512);
  doorCtx.fillStyle = '#334155';
  doorCtx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 24) {
    doorCtx.fillStyle = '#475569';
    doorCtx.fillRect(0, y, 512, 12);
    doorCtx.fillStyle = '#1E293B';
    doorCtx.fillRect(0, y + 12, 512, 12);
  }
  doorCtx.fillStyle = '#FACC15';
  doorCtx.fillRect(0, 440, 512, 28);
  doorCtx.fillStyle = '#0F172A';
  doorCtx.fillRect(20, 220, 472, 62);
  doorCtx.fillStyle = '#FACC15';
  doorCtx.font = 'bold 26px sans-serif';
  doorCtx.textAlign = 'center';
  doorCtx.fillText('AUTHORIZED GROWTH LINE', 256, 260);
  const corrugatedDoor = finalizeTexture(doorC, maxAniso, 1, 1);

  // 6. QC Inspection Monitor Texture
  const [qcC, qcCtx] = makeCanvas(512, 256);
  qcCtx.fillStyle = '#09111E';
  qcCtx.fillRect(0, 0, 512, 256);
  qcCtx.strokeStyle = '#2563EB';
  qcCtx.lineWidth = 4;
  qcCtx.strokeRect(8, 8, 496, 240);
  qcCtx.fillStyle = '#38BDF8';
  qcCtx.font = 'bold 24px monospace';
  qcCtx.fillText('QC OPTICAL SCAN · DAYS 31-60', 26, 48);
  qcCtx.fillStyle = '#FACC15';
  qcCtx.font = 'bold 18px monospace';
  qcCtx.fillText('TOLERANCE CHECK: ACTIVE', 26, 82);
  // Waveform / quality bars
  const bars = [0.65, 0.82, 0.74, 0.92, 0.88, 0.95, 0.79, 0.91, 0.86, 0.97];
  bars.forEach((v, idx) => {
    const bh = v * 100;
    qcCtx.fillStyle = v > 0.85 ? '#38BDF8' : '#2563EB';
    qcCtx.fillRect(30 + idx * 45, 220 - bh, 28, bh);
  });
  const qcMonitor = finalizeTexture(qcC, maxAniso, 1, 1);

  // 7. Control Room Telemetry Wall
  const [ctrlC, ctrlCtx] = makeCanvas(1024, 384);
  ctrlCtx.fillStyle = '#070D17';
  ctrlCtx.fillRect(0, 0, 1024, 384);
  ctrlCtx.strokeStyle = '#2563EB';
  ctrlCtx.lineWidth = 6;
  ctrlCtx.strokeRect(10, 10, 1004, 364);
  ctrlCtx.fillStyle = '#38BDF8';
  ctrlCtx.font = 'bold 34px sans-serif';
  ctrlCtx.fillText('AGGARWAL TRADING · GROWTH CONTROL ROOM', 38, 60);
  ctrlCtx.fillStyle = '#94A3B8';
  ctrlCtx.font = '20px monospace';
  ctrlCtx.fillText('PROPOSED 90-DAY TARGETS & 13-WEEK EXECUTION TELEMETRY', 38, 94);

  const cards = [
    { val: '24', lbl: 'SOCIAL POSTS' },
    { val: '6', lbl: 'APP VIDEOS' },
    { val: '60%', lbl: 'QUALIFIED RATE' },
    { val: '100%', lbl: 'LEAD TRACKING' },
    { val: '24H', lbl: 'RESPONSE SLA' },
    { val: '13', lbl: 'WEEKLY REVIEWS' },
  ];
  cards.forEach((c, idx) => {
    const x = 38 + idx * 158;
    ctrlCtx.fillStyle = '#111C2D';
    ctrlCtx.fillRect(x, 126, 142, 130);
    ctrlCtx.strokeStyle = idx % 2 === 0 ? '#2563EB' : '#FACC15';
    ctrlCtx.lineWidth = 2;
    ctrlCtx.strokeRect(x, 126, 142, 130);
    ctrlCtx.fillStyle = '#F8FAFC';
    ctrlCtx.font = 'bold 42px monospace';
    ctrlCtx.fillText(c.val, x + 16, 192);
    ctrlCtx.fillStyle = '#38BDF8';
    ctrlCtx.font = 'bold 13px sans-serif';
    ctrlCtx.fillText(c.lbl, x + 16, 228);
  });
  ctrlCtx.fillStyle = '#1E293B';
  ctrlCtx.fillRect(38, 282, 948, 56);
  ctrlCtx.fillStyle = '#2563EB';
  ctrlCtx.fillRect(46, 294, 300, 32);
  ctrlCtx.fillStyle = '#38BDF8';
  ctrlCtx.font = 'bold 16px monospace';
  ctrlCtx.fillText('DAYS 1-30 PROD', 58, 316);
  ctrlCtx.fillStyle = '#FACC15';
  ctrlCtx.fillRect(358, 294, 300, 32);
  ctrlCtx.fillStyle = '#0F172A';
  ctrlCtx.fillText('DAYS 31-60 QC', 372, 316);
  ctrlCtx.fillStyle = '#F58220';
  ctrlCtx.fillRect(670, 294, 306, 32);
  ctrlCtx.fillStyle = '#FFFFFF';
  ctrlCtx.fillText('DAYS 61-90 DISPATCH', 684, 316);
  const controlWall = finalizeTexture(ctrlC, maxAniso, 1, 1);

  // 8. Factory Entrance Portal Signboard (Aggarwal Trading + THE GROWTH FACTORY)
  const [signC, signCtx] = makeCanvas(1024, 256);
  signCtx.fillStyle = '#0F172A';
  signCtx.fillRect(0, 0, 1024, 256);
  signCtx.strokeStyle = '#FACC15';
  signCtx.lineWidth = 8;
  signCtx.strokeRect(10, 10, 1004, 236);
  // Stylized geometric 'A' + orange arrow logo mark on portal sign
  signCtx.fillStyle = '#FFFFFF';
  signCtx.beginPath();
  signCtx.moveTo(64, 178);
  signCtx.lineTo(118, 56);
  signCtx.lineTo(142, 56);
  signCtx.lineTo(100, 152);
  signCtx.lineTo(74, 152);
  signCtx.closePath();
  signCtx.fill();
  signCtx.beginPath();
  signCtx.moveTo(136, 94);
  signCtx.lineTo(166, 178);
  signCtx.lineTo(202, 178);
  signCtx.lineTo(154, 66);
  signCtx.closePath();
  signCtx.fill();
  signCtx.fillStyle = '#F58220';
  signCtx.beginPath();
  signCtx.moveTo(46, 176);
  signCtx.quadraticCurveTo(132, 134, 184, 72);
  signCtx.lineTo(212, 54);
  signCtx.lineTo(200, 102);
  signCtx.lineTo(186, 90);
  signCtx.quadraticCurveTo(134, 156, 46, 176);
  signCtx.fill();

  signCtx.fillStyle = '#FFFFFF';
  signCtx.font = 'bold 28px sans-serif';
  signCtx.fillText('AGGARWAL TRADING · WHERE TRUST BEGINS', 248, 78);
  signCtx.fillStyle = '#FACC15';
  signCtx.font = 'bold 64px sans-serif';
  signCtx.fillText('THE GROWTH FACTORY', 248, 152);
  signCtx.fillStyle = '#38BDF8';
  signCtx.font = 'bold 22px monospace';
  signCtx.fillText('90-DAY GROWTH PLAN · CONCEPTUAL ILLUSTRATION', 248, 202);
  const brandPortalSign = finalizeTexture(signC, maxAniso, 1, 1);

  // 9. Delivery Truck Side Graphics
  const [trkC, trkCtx] = makeCanvas(512, 256);
  trkCtx.fillStyle = '#F8FAFC';
  trkCtx.fillRect(0, 0, 512, 256);
  trkCtx.fillStyle = '#0F172A';
  trkCtx.fillRect(0, 0, 512, 64);
  trkCtx.fillStyle = '#F58220';
  trkCtx.fillRect(0, 64, 512, 12);
  trkCtx.fillStyle = '#FFFFFF';
  trkCtx.font = 'bold 28px sans-serif';
  trkCtx.fillText('AGGARWAL TRADING', 28, 44);
  trkCtx.fillStyle = '#0F172A';
  trkCtx.font = 'bold 34px sans-serif';
  trkCtx.fillText('90-DAY DISPATCH', 28, 146);
  trkCtx.fillStyle = '#2563EB';
  trkCtx.font = 'bold 20px monospace';
  trkCtx.fillText('FURNITURE & CABLE HARDWARE', 28, 188);
  trkCtx.fillStyle = '#FACC15';
  trkCtx.fillRect(0, 224, 512, 32);
  const truckSide = finalizeTexture(trkC, maxAniso, 1, 1);

  return {
    concreteFloor,
    hazardStripe,
    conveyorBelt,
    brushedSteel,
    corrugatedDoor,
    qcMonitor,
    controlWall,
    brandPortalSign,
    truckSide,
    dispose: () => {
      concreteFloor.dispose();
      hazardStripe.dispose();
      conveyorBelt.dispose();
      brushedSteel.dispose();
      corrugatedDoor.dispose();
      qcMonitor.dispose();
      controlWall.dispose();
      brandPortalSign.dispose();
      truckSide.dispose();
    },
  };
}
