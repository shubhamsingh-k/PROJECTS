const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d", { alpha: false });

let W = 0, H = 0, DPR = 1;
let cx = 0, cy = 0, scale = 1;
let time = 0;
let mouse = { x: -9999, y: -9999, active: false };
let pulse = 0;

const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;

function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = innerWidth;
  H = innerHeight;
  canvas.width = Math.floor(W * DPR);
  canvas.height = Math.floor(H * DPR);
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

  cx = W * 0.5;
  cy = H * 0.46;
  scale = Math.min(W / 900, H / 900);
}
addEventListener("resize", resize);
resize();

addEventListener("pointermove", e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  mouse.active = true;
});
addEventListener("pointerleave", () => mouse.active = false);
addEventListener("pointerdown", () => pulse = 1);

function rr(x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function glowCircle(x, y, r, inner, outer) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
}

/* ---------- stars ---------- */
const stars = Array.from({length: 260}, () => ({
  x: Math.random(), y: Math.random() * .86,
  r: Math.random() * 1.45 + .15,
  phase: Math.random() * TAU,
  speed: .4 + Math.random() * 1.5
}));

function drawStars() {
  for (const s of stars) {
    const a = .18 + .55 * (0.5 + 0.5 * Math.sin(time * s.speed + s.phase));
    ctx.fillStyle = `rgba(210,230,255,${a})`;
    ctx.beginPath();
    ctx.arc(s.x * W, s.y * H, s.r, 0, TAU);
    ctx.fill();
  }
}

/* ---------- floating particles ---------- */
const dust = Array.from({length: 900}, () => ({
  a: Math.random() * TAU,
  rr: .15 + Math.random() * .8,
  speed: .02 + Math.random() * .12,
  size: .3 + Math.random() * 1.7,
  drift: Math.random() * TAU
}));

function drawDust() {
  const radius = Math.min(W, H) * .46;
  for (const p of dust) {
    const a = p.a + time * p.speed;
    const r = radius * p.rr;
    const x = cx + Math.cos(a) * r * 1.1;
    const y = cy + Math.sin(a * 1.31 + p.drift) * r * .92;
    const alpha = .03 + .12 * (1 - p.rr);
    ctx.fillStyle = `rgba(125,195,255,${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, p.size, 0, TAU);
    ctx.fill();
  }
}

/* ---------- aura ---------- */
function drawAura() {
  const R = Math.min(W, H) * .43;
  const p = .5 + .5 * Math.sin(time * 1.4);
  const g = ctx.createRadialGradient(cx, cy - R*.1, 0, cx, cy - R*.1, R);
  g.addColorStop(0, `rgba(110,190,255,${.18 + .04*p})`);
  g.addColorStop(.28, `rgba(70,130,255,${.08 + .025*p})`);
  g.addColorStop(.65, "rgba(30,70,160,.025)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy - R*.1, R, 0, TAU);
  ctx.fill();

  ctx.save();
  ctx.translate(cx, cy - R*.1);
  ctx.rotate(time * .035);
  ctx.strokeStyle = `rgba(125,205,255,${.08 + .03*p})`;
  ctx.lineWidth = 1.3;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.ellipse(0, 0, R*(.62+i*.045), R*(.25+i*.025), i*.45, 0, TAU);
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------- mountains ---------- */
function drawMountains() {
  const y = H * .78;
  ctx.fillStyle = "#050914";
  ctx.beginPath();
  ctx.moveTo(0, H);
  ctx.lineTo(0, y);
  ctx.lineTo(W*.11, y-.15*H);
  ctx.lineTo(W*.21, y-.03*H);
  ctx.lineTo(W*.34, y-.19*H);
  ctx.lineTo(W*.47, y-.04*H);
  ctx.lineTo(W*.59, y-.22*H);
  ctx.lineTo(W*.73, y-.06*H);
  ctx.lineTo(W*.87, y-.17*H);
  ctx.lineTo(W, y-.04*H);
  ctx.lineTo(W, H);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "rgba(110,160,205,.08)";
  ctx.beginPath();
  ctx.moveTo(W*.34, y-.19*H);
  ctx.lineTo(W*.47, y-.04*H);
  ctx.lineTo(W*.40, y-.10*H);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#02040a";
  ctx.beginPath();
  ctx.moveTo(0,H);
  ctx.lineTo(0,y+.07*H);
  ctx.lineTo(W*.17,y+.01*H);
  ctx.lineTo(W*.31,y-.08*H);
  ctx.lineTo(W*.43,y+.02*H);
  ctx.lineTo(W*.62,y-.11*H);
  ctx.lineTo(W*.76,y+.02*H);
  ctx.lineTo(W,y-.04*H);
  ctx.lineTo(W,H);
  ctx.closePath();
  ctx.fill();
}

/* ---------- Shiva coordinates in local 900x900 space ---------- */
function X(v) { return cx + (v - 450) * scale; }
function Y(v) { return cy + (v - 430) * scale; }
function S(v) { return v * scale; }

/* ---------- jata ---------- */
function drawJata() {
  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 31; i++) {
    const x = 315 + i * 9.1;
    const sway = Math.sin(time*.65 + i*.37) * 8;
    const endX = x + sway + (i-15)*.55;
    const endY = 155 + Math.sin(i*.63)*17;

    const grad = ctx.createLinearGradient(X(x),Y(250),X(endX),Y(endY));
    grad.addColorStop(0, "#111827");
    grad.addColorStop(.45, "#374151");
    grad.addColorStop(1, "#090d16");
    ctx.strokeStyle = grad;
    ctx.lineWidth = S(9 + (i%4)*1.7);

    ctx.beginPath();
    ctx.moveTo(X(450 + (i-15)*3.4), Y(285));
    ctx.bezierCurveTo(
      X(x-70), Y(235 + Math.sin(i)*10),
      X(x+35), Y(endY+60),
      X(endX), Y(endY)
    );
    ctx.stroke();
  }

  // broad hair mass
  const g = ctx.createRadialGradient(X(450),Y(230),S(20),X(450),Y(230),S(230));
  g.addColorStop(0,"rgba(55,65,81,.7)");
  g.addColorStop(.55,"rgba(17,24,39,.9)");
  g.addColorStop(1,"rgba(2,6,15,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(X(450),Y(235),S(220),S(170),0,0,TAU);
  ctx.fill();
  ctx.restore();
}

/* ---------- moon ---------- */
function drawMoon() {
  const mx = X(552), my = Y(157);
  ctx.save();
  ctx.shadowColor = "rgba(220,240,255,.7)";
  ctx.shadowBlur = S(18);
  ctx.fillStyle = "#eef6ff";
  ctx.beginPath();
  ctx.arc(mx,my,S(30),0,TAU);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.arc(mx+S(12),my-S(9),S(28),0,TAU);
  ctx.fill();
  ctx.restore();

  ctx.globalCompositeOperation = "source-over";
}

/* ---------- face ---------- */
function drawFace() {
  // ears behind face
  const earGrad = ctx.createLinearGradient(X(295),Y(330),X(605),Y(500));
  earGrad.addColorStop(0,"#78879a");
  earGrad.addColorStop(.5,"#b7c4d1");
  earGrad.addColorStop(1,"#536274");

  ctx.fillStyle = earGrad;
  ctx.beginPath();
  ctx.ellipse(X(315),Y(390),S(48),S(78),-.16,0,TAU);
  ctx.ellipse(X(585),Y(390),S(48),S(78),.16,0,TAU);
  ctx.fill();

  // face shadow
  const face = ctx.createRadialGradient(X(420),Y(340),S(20),X(450),Y(450),S(190));
  face.addColorStop(0,"#d9e2ea");
  face.addColorStop(.35,"#aebdca");
  face.addColorStop(.7,"#718093");
  face.addColorStop(1,"#374151");

  ctx.fillStyle = face;
  ctx.beginPath();
  ctx.ellipse(X(450),Y(380),S(132),S(170),0,0,TAU);
  ctx.fill();

  // cheek shadows
  const shade = ctx.createRadialGradient(X(450),Y(470),S(10),X(450),Y(470),S(120));
  shade.addColorStop(0,"rgba(30,41,59,.22)");
  shade.addColorStop(1,"rgba(30,41,59,0)");
  ctx.fillStyle = shade;
  ctx.beginPath();
  ctx.ellipse(X(450),Y(445),S(135),S(100),0,0,TAU);
  ctx.fill();

  // eyebrows
  ctx.strokeStyle = "#1e293b";
  ctx.lineWidth = S(10);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(X(367),Y(342));
  ctx.quadraticCurveTo(X(405),Y(320),X(432),Y(344));
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(X(468),Y(344));
  ctx.quadraticCurveTo(X(500),Y(320),X(535),Y(342));
  ctx.stroke();

  // eyes
  ctx.strokeStyle = "#111827";
  ctx.lineWidth = S(5.5);
  ctx.beginPath();
  ctx.moveTo(X(370),Y(363));
  ctx.quadraticCurveTo(X(401),Y(386),X(431),Y(364));
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(X(469),Y(364));
  ctx.quadraticCurveTo(X(500),Y(386),X(530),Y(363));
  ctx.stroke();

  // irises
  for (const ex of [401,500]) {
    const ey = 369;
    ctx.fillStyle = "#0b1220";
    ctx.beginPath();
    ctx.arc(X(ex),Y(ey),S(8),0,TAU);
    ctx.fill();
    ctx.fillStyle = "rgba(230,245,255,.75)";
    ctx.beginPath();
    ctx.arc(X(ex-2.5),Y(ey-2.5),S(2.2),0,TAU);
    ctx.fill();
  }

  // nose
  ctx.strokeStyle = "rgba(30,41,59,.75)";
  ctx.lineWidth = S(5);
  ctx.beginPath();
  ctx.moveTo(X(452),Y(365));
  ctx.bezierCurveTo(X(438),Y(400),X(430),Y(425),X(447),Y(437));
  ctx.bezierCurveTo(X(455),Y(442),X(467),Y(440),X(474),Y(433));
  ctx.stroke();

  // lips
  ctx.strokeStyle = "#334155";
  ctx.lineWidth = S(4);
  ctx.beginPath();
  ctx.moveTo(X(418),Y(472));
  ctx.quadraticCurveTo(X(450),Y(486),X(482),Y(472));
  ctx.stroke();

  // third eye
  const glow = .55 + .45*Math.sin(time*3.1);
  ctx.save();
  ctx.shadowColor = `rgba(255,90,65,${.65*glow})`;
  ctx.shadowBlur = S(25);
  ctx.fillStyle = `rgba(255,85,65,${.88*glow})`;
  ctx.beginPath();
  ctx.ellipse(X(450),Y(316),S(8),S(23),0,0,TAU);
  ctx.fill();
  ctx.restore();

  // tripundra
  ctx.strokeStyle = "rgba(242,245,247,.85)";
  ctx.lineWidth = S(5);
  for (let i=0;i<3;i++) {
    ctx.beginPath();
    ctx.moveTo(X(421),Y(287+i*13));
    ctx.quadraticCurveTo(X(450),Y(294+i*13),X(479),Y(287+i*13));
    ctx.stroke();
  }

  // neck
  const neck = ctx.createLinearGradient(X(370),Y(510),X(530),Y(690));
  neck.addColorStop(0,"#8fa0b0");
  neck.addColorStop(.55,"#566579");
  neck.addColorStop(1,"#2d394b");
  ctx.fillStyle = neck;
  rr(X(366),Y(500),S(168),S(190),S(65));
  ctx.fill();

  // shoulders
  const body = ctx.createRadialGradient(X(450),Y(665),S(30),X(450),Y(700),S(260));
  body.addColorStop(0,"#8494a5");
  body.addColorStop(.6,"#435064");
  body.addColorStop(1,"#182131");
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(X(450),Y(730),S(250),S(175),0,0,TAU);
  ctx.fill();
}

/* ---------- Ganga ---------- */
function drawGanga() {
  const sway = Math.sin(time*1.25)*10;
  const x0 = X(490), y0 = Y(160);

  ctx.save();
  ctx.shadowColor = "rgba(80,210,255,.8)";
  ctx.shadowBlur = S(18);
  const g = ctx.createLinearGradient(x0,y0,x0,Y(370));
  g.addColorStop(0,"#f2fbff");
  g.addColorStop(.35,"#9de8ff");
  g.addColorStop(1,"#2196d3");
  ctx.strokeStyle = g;
  ctx.lineWidth = S(13);
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.moveTo(x0,y0);
  ctx.bezierCurveTo(
    X(475+sway),Y(195),
    X(515-sway),Y(235),
    X(488+sway),Y(290)
  );
  ctx.bezierCurveTo(
    X(470-sway),Y(325),
    X(510+sway),Y(345),
    X(490),Y(390)
  );
  ctx.stroke();

  ctx.strokeStyle = "rgba(240,252,255,.8)";
  ctx.lineWidth = S(3);
  ctx.beginPath();
  ctx.moveTo(x0-S(4),y0);
  ctx.bezierCurveTo(X(475+sway),Y(195),X(515-sway),Y(235),X(488+sway),Y(290));
  ctx.stroke();
  ctx.restore();

  // water droplets
  for(let i=0;i<18;i++){
    const yy = 190 + ((i*43 + time*35) % 220);
    const xx = 490 + Math.sin(i*1.7 + yy*.03 + time)*18;
    ctx.fillStyle = `rgba(160,235,255,${.25 + .25*Math.sin(i+time)})`;
    ctx.beginPath();
    ctx.arc(X(xx),Y(yy),S(2.2),0,TAU);
    ctx.fill();
  }
}

/* ---------- snake ---------- */
function drawSnake() {
  ctx.save();
  ctx.lineCap = "round";
  ctx.shadowColor = "rgba(25,180,110,.3)";
  ctx.shadowBlur = S(8);

  const wiggle = Math.sin(time*1.4)*7;
  ctx.strokeStyle = "#315f4b";
  ctx.lineWidth = S(18);
  ctx.beginPath();
  ctx.moveTo(X(352),Y(520));
  ctx.bezierCurveTo(
    X(320),Y(555),
    X(430+wiggle),Y(585),
    X(520),Y(555)
  );
  ctx.stroke();

  ctx.strokeStyle = "#5f8d70";
  ctx.lineWidth = S(5);
  ctx.beginPath();
  ctx.moveTo(X(352),Y(516));
  ctx.bezierCurveTo(X(320),Y(551),X(430+wiggle),Y(580),X(520),Y(551));
  ctx.stroke();

  // head
  ctx.fillStyle = "#3c7658";
  ctx.beginPath();
  ctx.ellipse(X(520),Y(551),S(25),S(19),-.1,0,TAU);
  ctx.fill();

  // eyes
  ctx.fillStyle = "#f6d36b";
  for (const yy of [547,558]) {
    ctx.beginPath();
    ctx.arc(X(531),Y(yy),S(3.2),0,TAU);
    ctx.fill();
  }

  // tongue
  const tongue = Math.sin(time*4) > .2;
  if (tongue) {
    ctx.strokeStyle = "#e77b7b";
    ctx.lineWidth = S(2);
    ctx.beginPath();
    ctx.moveTo(X(543),Y(553));
    ctx.lineTo(X(560),Y(548));
    ctx.moveTo(X(560),Y(548));
    ctx.lineTo(X(566),Y(543));
    ctx.moveTo(X(560),Y(548));
    ctx.lineTo(X(567),Y(552));
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------- rudraksha mala ---------- */
function drawMala() {
  ctx.strokeStyle = "rgba(55,35,25,.8)";
  ctx.lineWidth = S(4);
  ctx.beginPath();
  ctx.arc(X(450),Y(560),S(93),.18,Math.PI-.18);
  ctx.stroke();

  for(let i=0;i<23;i++){
    const a = .2 + i*(Math.PI-.4)/22;
    const x = 450 + Math.cos(a)*93;
    const y = 560 + Math.sin(a)*93;
    ctx.fillStyle = "#6b422d";
    ctx.beginPath();
    ctx.arc(X(x),Y(y),S(7),0,TAU);
    ctx.fill();
  }
}

/* ---------- trishul ---------- */
function drawTrishul() {
  const baseX = X(680);
  ctx.save();
  ctx.shadowColor = "rgba(255,200,70,.65)";
  ctx.shadowBlur = S(16);
  ctx.strokeStyle = "#e7b94e";
  ctx.lineWidth = S(7);
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.moveTo(baseX,Y(730));
  ctx.lineTo(baseX,Y(160));
  ctx.stroke();

  // three prongs
  ctx.beginPath();
  ctx.moveTo(baseX,Y(205));
  ctx.lineTo(X(680),Y(78));
  ctx.moveTo(baseX,Y(205));
  ctx.lineTo(X(635),Y(112));
  ctx.moveTo(baseX,Y(205));
  ctx.lineTo(X(725),Y(112));
  ctx.stroke();

  // curved outer prongs
  ctx.lineWidth = S(5);
  ctx.beginPath();
  ctx.arc(X(650),Y(125),S(35),Math.PI*1.05,Math.PI*1.92);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(X(710),Y(125),S(35),Math.PI*1.08,Math.PI*1.95);
  ctx.stroke();

  // damru
  const dy = 285 + Math.sin(time*2)*4;
  ctx.fillStyle = "#7b3f24";
  ctx.beginPath();
  ctx.moveTo(X(652),Y(dy));
  ctx.lineTo(X(708),Y(dy+26));
  ctx.lineTo(X(652),Y(dy+52));
  ctx.lineTo(X(596),Y(dy+26));
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#f1c65c";
  ctx.lineWidth = S(3);
  ctx.stroke();

  // strings
  ctx.beginPath();
  ctx.moveTo(X(626),Y(dy+25)); ctx.lineTo(X(595),Y(dy+8));
  ctx.moveTo(X(678),Y(dy+27)); ctx.lineTo(X(710),Y(dy+8));
  ctx.stroke();
  ctx.restore();
}

/* ---------- particle field forming an Om-like energy ring ---------- */
const particles = Array.from({length: 2400}, (_,i) => ({
  a: Math.random()*TAU,
  r: 145 + Math.random()*185,
  size: .4 + Math.random()*1.9,
  phase: Math.random()*TAU,
  speed: .15 + Math.random()*.8,
  seed: i
}));

function drawParticles() {
  const R = S(1);
  for(const p of particles){
    const breathing = Math.sin(time*p.speed + p.phase)*8;
    let r = p.r + breathing;
    let a = p.a + time*(.01 + p.speed*.002);

    let x = X(450) + Math.cos(a)*S(r);
    let y = Y(455) + Math.sin(a)*S(r*.72);

    if(mouse.active){
      const dx = x-mouse.x, dy = y-mouse.y;
      const d2 = dx*dx+dy*dy;
      if(d2 < 130*130){
        const d = Math.sqrt(d2)||1;
        const push = (130-d)/130 * 38;
        x += dx/d*push;
        y += dy/d*push;
      }
    }

    const alpha = .08 + .22*(1-p.r/340);
    ctx.fillStyle = `rgba(135,210,255,${alpha})`;
    ctx.beginPath();
    ctx.arc(x,y,p.size*R,0,TAU);
    ctx.fill();
  }
}

/* ---------- energy rays ---------- */
function drawRays() {
  ctx.save();
  ctx.translate(cx,cy);
  const R = Math.min(W,H)*.47;
  for(let i=0;i<26;i++){
    const a = i*TAU/26 + time*.008;
    const len = R*(.55+.25*Math.sin(i*1.7+time));
    ctx.strokeStyle = `rgba(105,185,255,${.025+.025*Math.sin(time+i)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a)*R*.18, Math.sin(a)*R*.18);
    ctx.lineTo(Math.cos(a)*len, Math.sin(a)*len);
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------- pulse wave ---------- */
function drawPulse() {
  if(pulse <= 0) return;
  ctx.save();
  ctx.strokeStyle = `rgba(160,225,255,${pulse*.45})`;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx,cy,S(160 + (1-pulse)*400),0,TAU);
  ctx.stroke();
  ctx.restore();
  pulse *= .965;
}

/* ---------- main scene ---------- */
function draw() {
  time += .016;

  // deep-space background
  const bg = ctx.createRadialGradient(cx,cy*.82,0,cx,cy*.82,Math.max(W,H)*.75);
  bg.addColorStop(0,"#101d35");
  bg.addColorStop(.45,"#070e1d");
  bg.addColorStop(1,"#010207");
  ctx.fillStyle = bg;
  ctx.fillRect(0,0,W,H);

  drawStars();
  drawAura();
  drawRays();
  drawDust();
  drawParticles();
  drawMountains();

  ctx.save();
  drawJata();
  drawMoon();
  drawGanga();
  drawFace();
  drawSnake();
  drawMala();
  drawTrishul();
  ctx.restore();

  drawPulse();

  requestAnimationFrame(draw);
}

draw();
