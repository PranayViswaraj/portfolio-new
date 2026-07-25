// server.js — npm install express  →  node server.js  →  http://localhost:3000
// Electronics × Software portfolio — animated 3D PCB / circuit scene (Three.js) + React UI, served by Express.

const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
app.use(express.json());

const DB_FILE = path.join(__dirname, "messages.json");
if (!fs.existsSync(DB_FILE)) fs.writeFileSync(DB_FILE, "[]");

// ===================== DATA =====================
const DATA = {
  profile: {
    name: "Pranay V",
    role: "Electronics & Communication Engineer",
    tagline: "I design circuits. I ship software. I connect both.",
    email: "vpranay2005@gmail.com",
    phone: "+91 73584 94750",
    location: "Chennai, Tamil Nadu, India",
    college: "SVCE Sriperumbudur",
    github: "https://github.com/PranayViswaraj",
    linkedin: "https://www.linkedin.com/in/pranay-v-78740427a/"
  },
  hwStack: [["KiCad PCB Design", 80], ["Schematic Capture", 85], ["Embedded C / Firmware", 75], ["I2C / SPI / UART", 78], ["Signal Analysis (SDR)", 65]],
  swStack: [["React / Node", 70], ["Python", 65], ["C / C++", 75], ["DSA", 55], ["Machine Learning", 50]],
  boards: [
    { name: "ESP32 IoT Sensor Hub", layers: "2-layer", mcu: "ESP32-WROOM", io: "MQTT · I2C · ADC", desc: "Wireless multi-sensor hub streaming live telemetry to a React dashboard over MQTT." },
    { name: "PCB Power Monitor", layers: "2-layer", mcu: "ATmega328P", io: "I2C · Shunt ADC", desc: "Custom board measuring real-time voltage & current with onboard telemetry logging." },
    { name: "RF Signal Analyzer", layers: "4-layer", mcu: "STM32 + SDR front-end", io: "SPI · RF", desc: "SDR-based capture front-end paired with a spectrum visualizer." }
  ],
  circuits: [
    { icon: "⚡", title: "Buck Converter Module", desc: "Switching regulator stage, 12V→5V, synchronous topology with feedback compensation.", stack: ["KiCad", "SPICE"] },
    { icon: "📶", title: "RF Front-End", desc: "Matched-impedance RF chain feeding an SDR capture pipeline.", stack: ["RF", "Matching Network"] },
    { icon: "🔌", title: "Sensor Interface Board", desc: "Multiplexed analog front-end for multi-sensor IoT acquisition.", stack: ["I2C", "ADC"] },
    { icon: "🧠", title: "Edge ML Carrier Board", desc: "Carrier PCB hosting a vision module for on-device inference.", stack: ["Embedded ML", "Camera"] }
  ],
  software: [
    { icon: "📡", title: "Telemetry Dashboard", desc: "React + Node dashboard visualizing live sensor streams over MQTT/WebSocket.", stack: ["React", "Node", "MQTT"] },
    { icon: "🧠", title: "Real-Time Vision ML", desc: "Object detection pipeline running inference on a live camera feed.", stack: ["Python", "OpenCV", "TensorFlow"] },
    { icon: "💻", title: "Full-Stack Analytics App", desc: "Auth, charts, and a Node/Mongo backend behind a clean dashboard UI.", stack: ["React", "Node", "MongoDB"] },
    { icon: "🎮", title: "Game Engine Demo", desc: "2D platformer prototype with custom physics and level editor.", stack: ["Unity", "C#"] }
  ],
  certs: [
    { icon: "⚡", title: "PCB Design Basics", desc: "KiCad schematic capture and PCB layout fundamentals.", stack: ["KiCad"] },
    { icon: "🔧", title: "Embedded Systems Essentials", desc: "Hands-on microcontroller and embedded C certification.", stack: ["Embedded C"] },
    { icon: "💻", title: "Python for Everybody", desc: "Coursera — programming fundamentals & data structures.", stack: ["Python"] },
    { icon: "🧠", title: "Machine Learning Specialization", desc: "Supervised / unsupervised learning fundamentals.", stack: ["ML"] }
  ]
};

app.get("/api/data", (req, res) => res.json(DATA));

app.post("/api/contact", (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ error: "Missing fields" });
  const data = JSON.parse(fs.readFileSync(DB_FILE));
  data.push({ name, email, subject, message, date: new Date().toISOString() });
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
  res.json({ ok: true, msg: "Signal received — thanks for reaching out!" });
});

// ===================== FRONTEND =====================
const HTML = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>Pranay V — Hardware × Software</title>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
<script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<style>
*{margin:0;padding:0;box-sizing:border-box;}
:root{
  --pcb:#062b1a; --pcb2:#0a3a23; --pcb3:#0f4d2e;
  --copper:#ff8a3d; --copper2:#ffb060;
  --trace:#39ff8f; --trace2:#00e5ff;
  --gold:#ffd60a; --magenta:#ff2d78; --violet:#9b5de5;
  --ink:#06080a; --ink2:#0b0f0d; --ink3:#121913;
  --border:rgba(57,255,143,.12); --border2:rgba(57,255,143,.25);
  --txt:#eafff2; --txt2:#8fae9c; --txt3:#52685b;
  --r1:linear-gradient(135deg,#39ff8f,#00e5ff); --r2:linear-gradient(135deg,#ff8a3d,#ff2d78);
  --sb:260px; --sbc:70px;
}
body{font-family:'DM Sans',sans-serif;background:var(--ink);color:var(--txt);overflow-x:hidden;}
::-webkit-scrollbar{width:5px;}::-webkit-scrollbar-thumb{background:var(--border2);border-radius:3px;}
#bg{position:fixed;inset:0;z-index:0;}
.scrim{position:fixed;inset:0;z-index:1;pointer-events:none;background:radial-gradient(ellipse at 50% 0%,rgba(6,8,10,.15),rgba(6,8,10,.96) 78%);}
#root{position:relative;z-index:2;}

/* sidebar */
#sidebar{position:fixed;top:0;left:0;width:var(--sb);height:100vh;background:rgba(7,12,9,.94);border-right:1px solid var(--border2);
z-index:100;display:flex;flex-direction:column;transition:width .3s;overflow:hidden;backdrop-filter:blur(20px);}
#sidebar.collapsed{width:var(--sbc);}
.sb-head{display:flex;align-items:center;gap:10px;padding:18px 14px;border-bottom:1px solid var(--border);min-height:66px;}
.sb-av{width:38px;height:38px;border-radius:9px;background:var(--r1);display:flex;align-items:center;justify-content:center;
font-family:'Syne',sans-serif;font-weight:800;color:var(--ink);flex-shrink:0;position:relative;}
.sb-av::after{content:'';position:absolute;inset:-3px;border:1px dashed rgba(57,255,143,.4);border-radius:12px;}
.sb-name{font-family:'Syne',sans-serif;font-weight:700;font-size:.9rem;white-space:nowrap;}
.sb-role{font-size:.63rem;color:var(--txt3);font-family:'JetBrains Mono',monospace;white-space:nowrap;}
.sb-toggle{margin-left:auto;width:26px;height:26px;border-radius:6px;background:var(--border);border:none;color:var(--txt3);cursor:pointer;flex-shrink:0;}
#sidebar.collapsed .sb-toggle{transform:rotate(180deg);}
.sb-scroll{flex:1;overflow-y:auto;padding:12px 8px;}
.sb-sec{font-size:.58rem;letter-spacing:.14em;text-transform:uppercase;color:var(--txt3);padding:10px 10px 6px;font-family:'JetBrains Mono',monospace;white-space:nowrap;}
#sidebar.collapsed .sb-sec,#sidebar.collapsed .sb-lbl,#sidebar.collapsed .sb-info{opacity:0;}
.sb-item{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:7px;color:var(--txt2);cursor:pointer;font-size:.84rem;
border:1px solid transparent;background:none;width:100%;white-space:nowrap;overflow:hidden;margin-bottom:2px;text-align:left;}
.sb-item:hover{background:rgba(57,255,143,.06);color:var(--txt);}
.sb-item.active{background:rgba(57,255,143,.1);color:var(--trace);border-color:var(--border2);}
.sb-ico{width:16px;text-align:center;flex-shrink:0;}
#sidebar.collapsed .sb-item{justify-content:center;}
.sb-foot{padding:12px;border-top:1px solid var(--border);}
.sb-status{display:flex;align-items:center;gap:8px;background:rgba(57,255,143,.07);border:1px solid var(--border2);border-radius:7px;padding:8px 10px;}
.sb-dot{width:7px;height:7px;border-radius:50%;background:var(--trace);box-shadow:0 0 8px var(--trace);animation:blink 2s infinite;flex-shrink:0;}
@keyframes blink{50%{opacity:.25;}}
.sb-st{font-size:.68rem;color:var(--trace);font-family:'JetBrains Mono',monospace;white-space:nowrap;}

#wrap{margin-left:var(--sb);transition:margin-left .3s;min-height:100vh;}
#wrap.collapsed{margin-left:var(--sbc);}

.page{padding:48px 56px;max-width:1180px;}
.label{font-family:'JetBrains Mono',monospace;font-size:.68rem;letter-spacing:.16em;text-transform:uppercase;color:var(--trace);margin-bottom:10px;}
.title{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(2rem,4.2vw,3rem);background:var(--r1);
-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:12px;}
.sub{color:var(--txt2);font-weight:300;max-width:560px;margin-bottom:44px;}

/* hero */
.hero{display:flex;gap:50px;align-items:center;min-height:84vh;}
.hero-left{flex:1;}
.pill{display:inline-flex;gap:8px;align-items:center;padding:7px 16px;border-radius:6px;background:rgba(57,255,143,.08);
border:1px solid var(--border2);color:var(--trace);font-family:'JetBrains Mono',monospace;font-size:.72rem;margin-bottom:22px;}
.hero h1{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(2.6rem,6.4vw,4.8rem);line-height:.97;letter-spacing:-.03em;
background:linear-gradient(135deg,#39ff8f,#00e5ff,#ff8a3d);background-size:200% 200%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;
animation:shift 7s ease infinite;margin-bottom:14px;}
@keyframes shift{50%{background-position:100% 50%;}}
.hero .role{color:var(--txt2);margin-bottom:8px;font-weight:300;}
.typed{font-family:'JetBrains Mono',monospace;color:var(--copper2);min-height:22px;margin-bottom:22px;}
.hero p.bio{max-width:480px;color:var(--txt2);line-height:1.75;font-weight:300;margin-bottom:30px;}
.btnrow{display:flex;gap:14px;flex-wrap:wrap;}
.btn{padding:13px 24px;border-radius:8px;font-weight:600;font-size:.86rem;border:none;cursor:pointer;transition:.3s;text-decoration:none;display:inline-flex;align-items:center;gap:8px;color:var(--txt);}
.btn-glow{background:var(--r1);color:var(--ink);box-shadow:0 0 28px rgba(57,255,143,.25);}
.btn-glow:hover{transform:translateY(-2px);}
.btn-outline{background:transparent;border:1px solid var(--border2);}
.btn-outline:hover{background:rgba(57,255,143,.06);}
.hero-right{width:360px;flex-shrink:0;}
.chip-card{background:linear-gradient(160deg,var(--ink2),var(--ink3));border:1px solid var(--border2);border-radius:14px;padding:24px;position:relative;}
.chip-card::before{content:'';position:absolute;top:0;left:18px;right:18px;height:2px;background:var(--r1);}
.chip-pins{position:absolute;top:-6px;left:0;right:0;display:flex;justify-content:space-around;padding:0 14px;}
.chip-pins span{width:6px;height:6px;background:var(--copper);border-radius:1px;}
.chip-title{text-align:center;font-family:'Syne',sans-serif;font-weight:700;margin-bottom:4px;}
.chip-sub{text-align:center;color:var(--txt2);font-size:.76rem;margin-bottom:18px;font-family:'JetBrains Mono',monospace;}
.chip-row{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px dashed var(--border);font-size:.81rem;}
.chip-row:last-child{border:none;}
.c-key{color:var(--txt3);font-family:'JetBrains Mono',monospace;font-size:.7rem;}
.quick-stats{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:18px;}
.q-stat{background:var(--ink3);border-radius:8px;padding:12px;text-align:center;border:1px solid var(--border);}
.q-num{font-family:'Syne',sans-serif;font-size:1.25rem;font-weight:800;background:var(--r1);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.q-lbl{font-size:.62rem;color:var(--txt3);font-family:'JetBrains Mono',monospace;}

/* skills */
.skill-cols{display:grid;grid-template-columns:1fr 1fr;gap:50px;}
.skill-row{margin-bottom:18px;}
.skill-head{display:flex;justify-content:space-between;font-size:.85rem;margin-bottom:7px;}
.skill-track{height:6px;background:rgba(255,255,255,.07);border-radius:3px;overflow:hidden;position:relative;}
.skill-fill{height:100%;border-radius:3px;width:0;transition:width 1.3s cubic-bezier(.25,.46,.45,.94);}

/* boards */
.board-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:22px;}
.board-card{background:linear-gradient(160deg,var(--pcb2),var(--pcb));border:1px solid var(--border2);border-radius:14px;padding:22px;position:relative;overflow:hidden;}
.board-card::before{content:'';position:absolute;inset:0;background-image:
  repeating-linear-gradient(90deg, rgba(255,138,61,.06) 0px, rgba(255,138,61,.06) 1px, transparent 1px, transparent 22px),
  repeating-linear-gradient(0deg, rgba(255,138,61,.06) 0px, rgba(255,138,61,.06) 1px, transparent 1px, transparent 22px);
  pointer-events:none;}
.board-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;position:relative;}
.board-name{font-family:'Syne',sans-serif;font-weight:700;font-size:1rem;}
.board-tag{font-size:.65rem;padding:3px 9px;border-radius:5px;background:rgba(255,138,61,.12);border:1px solid rgba(255,138,61,.3);color:var(--copper2);font-family:'JetBrains Mono',monospace;}
.board-desc{color:var(--txt2);font-size:.83rem;line-height:1.6;margin-bottom:14px;position:relative;}
.board-meta{display:flex;gap:14px;font-size:.7rem;color:var(--txt3);font-family:'JetBrains Mono',monospace;position:relative;flex-wrap:wrap;}
.board-meta b{color:var(--trace);}

/* card grid */
.card-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;}
.card{background:var(--ink2);border:1px solid var(--border);border-radius:14px;padding:24px;position:relative;overflow:hidden;transition:.4s;}
.card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:var(--r1);}
.card:nth-child(2)::before{background:var(--r2);}
.card:nth-child(3)::before{background:linear-gradient(135deg,var(--gold),var(--magenta));}
.card:nth-child(4)::before{background:linear-gradient(135deg,var(--violet),var(--trace));}
.card:hover{transform:translateY(-6px);border-color:var(--border2);}
.card-ico{font-size:1.5rem;margin-bottom:14px;}
.card h3{font-family:'Syne',sans-serif;font-size:1rem;margin-bottom:8px;}
.card p{color:var(--txt2);font-size:.82rem;line-height:1.6;font-weight:300;margin-bottom:12px;}
.tagrow{display:flex;flex-wrap:wrap;gap:6px;}
.tag{padding:4px 9px;border-radius:5px;background:var(--ink3);border:1px solid var(--border);font-size:.67rem;color:var(--txt2);font-family:'JetBrains Mono',monospace;}

/* contact */
.contact-layout{display:grid;grid-template-columns:1fr 380px;gap:50px;}
.c-item{display:flex;align-items:center;gap:14px;padding:16px 18px;background:var(--ink2);border:1px solid var(--border);border-radius:10px;
margin-bottom:12px;text-decoration:none;color:var(--txt);transition:.3s;}
.c-item:hover{transform:translateX(5px);border-color:var(--border2);}
.c-ico{width:38px;height:38px;border-radius:8px;background:var(--ink3);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--trace);}
.c-title{font-weight:600;font-size:.85rem;}
.c-val{font-size:.78rem;color:var(--txt2);}
.contact-box{background:var(--ink2);border:1px solid var(--border2);border-radius:14px;padding:28px;}
.contact-box input,.contact-box textarea{width:100%;background:var(--ink3);border:1px solid var(--border);border-radius:7px;
padding:11px 13px;color:var(--txt);font-family:'DM Sans',sans-serif;margin-bottom:11px;outline:none;font-size:.85rem;}
.contact-box textarea{min-height:90px;resize:none;}
.contact-box button{width:100%;padding:12px;border-radius:8px;background:var(--r1);border:none;color:var(--ink);font-weight:700;cursor:pointer;font-family:'Syne',sans-serif;}
.status-msg{margin-top:10px;font-size:.78rem;color:var(--trace);font-family:'JetBrains Mono',monospace;}
.social-row{display:flex;gap:10px;margin-top:18px;}
.soc{padding:9px 16px;border-radius:7px;background:var(--ink2);border:1px solid var(--border);color:var(--txt2);text-decoration:none;font-size:.8rem;display:inline-flex;gap:7px;align-items:center;}
.soc:hover{color:var(--trace);border-color:var(--border2);}

.reveal{opacity:0;transform:translateY(20px);transition:opacity .6s,transform .6s;}
.reveal.in{opacity:1;transform:translateY(0);}

@media(max-width:900px){
  #sidebar{transform:translateX(-100%);}
  #sidebar.mobopen{transform:translateX(0);}
  #wrap{margin-left:0!important;}
  .page{padding:80px 20px 40px;}
  .hero{flex-direction:column;}
  .hero-right{width:100%;}
  .skill-cols,.contact-layout{grid-template-columns:1fr;}
}
.mobbar{display:none;position:fixed;top:0;left:0;right:0;height:56px;background:rgba(6,8,10,.92);z-index:200;
align-items:center;gap:12px;padding:0 16px;border-bottom:1px solid var(--border);backdrop-filter:blur(14px);}
@media(max-width:900px){.mobbar{display:flex;}}
.mobbtn{width:34px;height:34px;border-radius:8px;background:var(--border);border:none;color:var(--txt);}
</style>
</head>
<body>
<canvas id="bg"></canvas>
<div class="scrim"></div>
<div id="root"></div>

<script type="text/babel">
const {useEffect, useRef, useState} = React;

// ===================== 3D PCB / CIRCUIT SCENE =====================
function ThreeBG(){
  useEffect(()=>{
    const canvas = document.getElementById('bg');
    const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true});
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, window.innerWidth/window.innerHeight, 0.1, 1000);
    camera.position.set(0, 16, 34);
    camera.lookAt(0,0,0);

    scene.add(new THREE.AmbientLight(0x224433, 1.2));
    const key = new THREE.PointLight(0x39ff8f, 2.2, 80); key.position.set(10,18,18); scene.add(key);
    const rim = new THREE.PointLight(0xff8a3d, 1.6, 80); rim.position.set(-16,8,-10); scene.add(rim);
    const rim2 = new THREE.PointLight(0x00e5ff, 1.2, 80); rim2.position.set(0,-10,12); scene.add(rim2);

    const boardGroup = new THREE.Group();
    scene.add(boardGroup);

    // PCB substrate
    const boardGeo = new THREE.BoxGeometry(30, 0.5, 20, 1,1,1);
    const boardMat = new THREE.MeshStandardMaterial({color:0x06351f, roughness:.55, metalness:.25});
    const board = new THREE.Mesh(boardGeo, boardMat);
    boardGroup.add(board);

    // grid silkscreen lines on top
    const gridGroup = new THREE.Group();
    const gridMat = new THREE.LineBasicMaterial({color:0x1f6b44, transparent:true, opacity:.5});
    for(let x=-14;x<=14;x+=2){
      const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x,0.26,-10),new THREE.Vector3(x,0.26,10)]);
      gridGroup.add(new THREE.Line(g, gridMat));
    }
    for(let z=-10;z<=10;z+=2){
      const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-14,0.26,z),new THREE.Vector3(14,0.26,z)]);
      gridGroup.add(new THREE.Line(g, gridMat));
    }
    boardGroup.add(gridGroup);

    // copper traces: random orthogonal paths
    const tracePaths = [];
    function randPath(){
      let x=-13+Math.random()*26, z=-9+Math.random()*18;
      const pts=[new THREE.Vector3(x,0.3,z)];
      const segs = 3+Math.floor(Math.random()*4);
      for(let i=0;i<segs;i++){
        if(Math.random()>0.5) x += (Math.random()>0.5?1:-1)*(2+Math.random()*4);
        else z += (Math.random()>0.5?1:-1)*(2+Math.random()*3);
        x = Math.max(-14,Math.min(14,x)); z = Math.max(-9,Math.min(9,z));
        pts.push(new THREE.Vector3(x,0.3,z));
      }
      return pts;
    }
    const traceColors = [0x39ff8f,0x00e5ff,0xff8a3d];
    for(let i=0;i<26;i++){
      const pts = randPath();
      tracePaths.push(pts);
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({color:traceColors[i%3], transparent:true, opacity:.55});
      boardGroup.add(new THREE.Line(geo, mat));
    }

    // IC chips
    const chipGroup = new THREE.Group();
    const chipPositions = [[-8,2.5],[5,2.5],[-2,2.5],[9,2.5],[-11,-4],[3,-5],[10,-3]];
    chipPositions.forEach(([cx,cz],i)=>{
      const size = i%3===0 ? 2.4 : 1.5;
      const h = i%2===0 ? 1.1 : 0.7;
      const geo = new THREE.BoxGeometry(size, h, size);
      const mat = new THREE.MeshStandardMaterial({color:0x10141a, roughness:.35, metalness:.6, emissive:0x0a2a1a, emissiveIntensity:.4});
      const chip = new THREE.Mesh(geo, mat);
      chip.position.set(cx, 0.5+h/2, cz);
      chip.userData.baseY = chip.position.y;
      chip.userData.phase = Math.random()*Math.PI*2;
      chipGroup.add(chip);
      // pin dot marker
      const dotGeo = new THREE.SphereGeometry(0.08,8,8);
      const dotMat = new THREE.MeshBasicMaterial({color:0xffd60a});
      const dot = new THREE.Mesh(dotGeo,dotMat);
      dot.position.set(cx-size/2+0.2, 0.5+h+0.05, cz-size/2+0.2);
      chipGroup.add(dot);
    });
    boardGroup.add(chipGroup);

    // glowing current pulses traveling along trace paths
    const pulseCount = 18;
    const pulses = [];
    const pulseGeo = new THREE.SphereGeometry(0.16, 8, 8);
    for(let i=0;i<pulseCount;i++){
      const path = tracePaths[Math.floor(Math.random()*tracePaths.length)];
      const color = traceColors[Math.floor(Math.random()*3)];
      const mat = new THREE.MeshBasicMaterial({color});
      const mesh = new THREE.Mesh(pulseGeo, mat);
      boardGroup.add(mesh);
      pulses.push({mesh, path, t: Math.random(), speed: 0.0025+Math.random()*0.004});
    }

    // floating data-particles above board (software <-> hardware link)
    const PCOUNT = 90;
    const positions = new Float32Array(PCOUNT*3);
    for(let i=0;i<PCOUNT;i++){
      positions[i*3]=(Math.random()-0.5)*60;
      positions[i*3+1]=Math.random()*26-2;
      positions[i*3+2]=(Math.random()-0.5)*40;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions,3));
    const pMat = new THREE.PointsMaterial({color:0x00e5ff, size:0.5, transparent:true, opacity:.45});
    const floatPts = new THREE.Points(pGeo, pMat);
    scene.add(floatPts);

    boardGroup.rotation.x = -0.45;

    let mx=0,my=0;
    window.addEventListener('mousemove', e=>{mx=e.clientX/window.innerWidth-0.5; my=e.clientY/window.innerHeight-0.5;});

    function lerpPath(path, t){
      const segCount = path.length-1;
      const ft = t*segCount;
      const i = Math.min(segCount-1, Math.floor(ft));
      const localT = ft-i;
      const a = path[i], b = path[i+1];
      return new THREE.Vector3().lerpVectors(a,b,localT);
    }

    let raf;
    function animate(){
      raf = requestAnimationFrame(animate);
      const time = performance.now()*0.001;

      boardGroup.rotation.y += 0.0015;
      boardGroup.rotation.x = -0.45 + my*0.12;
      boardGroup.rotation.y += mx*0.0006;

      chipGroup.children.forEach(c=>{
        if(c.geometry.type==='BoxGeometry'){
          c.position.y = c.userData.baseY + Math.sin(time*1.4 + c.userData.phase)*0.12;
        }
      });

      pulses.forEach(p=>{
        p.t += p.speed;
        if(p.t>1) p.t=0;
        const pos = lerpPath(p.path, p.t);
        p.mesh.position.copy(pos);
      });

      floatPts.rotation.y += 0.0006;

      camera.position.x += (mx*8 - camera.position.x)*0.02;
      camera.position.y += (16 - my*5 - camera.position.y)*0.02;
      camera.lookAt(0,0,0);

      renderer.render(scene,camera);
    }
    animate();

    function onResize(){
      camera.aspect = window.innerWidth/window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }
    window.addEventListener('resize', onResize);
    return ()=>{ cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  },[]);
  return null;
}

function useTyping(phrases){
  const [text,setText]=useState('');
  useEffect(()=>{
    let pi=0,ci=0,del=false,timeout;
    function tick(){
      const p=phrases[pi];
      setText(del?p.substring(0,ci-1):p.substring(0,ci+1));
      del?ci--:ci++;
      if(!del && ci===p.length){timeout=setTimeout(()=>{del=true;tick();},1700);return;}
      else if(del && ci===0){del=false;pi=(pi+1)%phrases.length;}
      timeout=setTimeout(tick, del?38:88);
    }
    tick();
    return ()=>clearTimeout(timeout);
  },[]);
  return text;
}

function useReveal(dep){
  useEffect(()=>{
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(entries=>{
      entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('in'); });
    },{threshold:.12});
    els.forEach(el=>io.observe(el));
    return ()=>io.disconnect();
  },[dep]);
}

const NAV = [
  {sec:"Main", items:[["home","Home","fa-house"],["skills","Skills","fa-bolt"],["contact","Contact","fa-envelope"]]},
  {sec:"Hardware", items:[["boards","PCB Boards","fa-microchip"],["circuits","Circuit Designs","fa-diagram-project"]]},
  {sec:"Software", items:[["software","Software Builds","fa-code"],["certs","Certifications","fa-certificate"]]},
];

function Sidebar({page,setPage,collapsed,setCollapsed,mobOpen,setMobOpen}){
  return (
    <aside id="sidebar" className={(collapsed?'collapsed ':'')+(mobOpen?'mobopen':'')}>
      <div className="sb-head">
        <div className="sb-av">PV</div>
        <div className="sb-info">
          <div className="sb-name">Pranay V</div>
          <div className="sb-role">ECE · Hardware + Software</div>
        </div>
        <button className="sb-toggle" onClick={()=>setCollapsed(!collapsed)}><i className="fas fa-chevron-left"></i></button>
      </div>
      <div className="sb-scroll">
        {NAV.map(group=>(
          <div key={group.sec}>
            <div className="sb-sec">{group.sec}</div>
            {group.items.map(([id,label,ico])=>(
              <button key={id} className={"sb-item "+(page===id?'active':'')} onClick={()=>{setPage(id); setMobOpen(false);}}>
                <span className="sb-ico"><i className={"fas "+ico}></i></span>
                <span className="sb-lbl">{label}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="sb-foot">
        <div className="sb-status"><div className="sb-dot"></div><span className="sb-st">Signal: active</span></div>
      </div>
    </aside>
  );
}

function Home({data, setPage}){
  const typed = useTyping(['Designing PCBs','Writing Firmware','Building Full-Stack Apps','Training ML Models']);
  useReveal();
  const p = data.profile;
  return (
    <div className="page hero">
      <div className="hero-left">
        <div className="pill reveal"><span className="sb-dot"></span>Hardware × Software Engineer</div>
        <h1 className="reveal">{p.name}</h1>
        <div className="role reveal">{p.role}</div>
        <div className="typed reveal">&gt; {typed}<span style={{opacity:.6}}>_</span></div>
        <p className="bio reveal">{p.tagline} From schematic capture and PCB layout to full-stack dashboards and embedded ML — I work across the entire stack, from silicon to UI.</p>
        <div className="btnrow reveal">
          <button className="btn btn-glow" onClick={()=>setPage('boards')}><i className="fas fa-microchip"></i> View PCB Work</button>
          <button className="btn btn-outline" onClick={()=>setPage('contact')}><i className="fas fa-paper-plane"></i> Get In Touch</button>
        </div>
      </div>
      <div className="hero-right reveal">
        <div className="chip-card">
          <div className="chip-pins">{Array.from({length:10}).map((_,i)=><span key={i}></span>)}</div>
          <div className="chip-title">{p.name}</div>
          <div className="chip-sub">{p.email}</div>
          <div className="chip-row"><span className="c-key">location</span><span>{p.location}</span></div>
          <div className="chip-row"><span className="c-key">college</span><span>{p.college}</span></div>
          <div className="chip-row"><span className="c-key">domain</span><span>ECE / Embedded</span></div>
          <div className="quick-stats">
            <div className="q-stat"><div className="q-num">{data.boards.length}</div><div className="q-lbl">pcb boards</div></div>
            <div className="q-stat"><div className="q-num">{data.circuits.length}</div><div className="q-lbl">circuits</div></div>
            <div className="q-stat"><div className="q-num">{data.software.length}</div><div className="q-lbl">sw builds</div></div>
            <div className="q-stat"><div className="q-num">{data.certs.length}</div><div className="q-lbl">certs</div></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Skills({data}){
  useReveal();
  useEffect(()=>{
    const t = setTimeout(()=>{ document.querySelectorAll('.skill-fill').forEach(f=>{ f.style.width = f.dataset.w+'%'; }); },200);
    return ()=>clearTimeout(t);
  },[]);
  return (
    <div className="page">
      <div className="label reveal">Capability matrix</div>
      <h2 className="title reveal">Skills</h2>
      <p className="sub reveal">Engineering across the stack — copper traces to component trees.</p>
      <div className="skill-cols">
        <div>
          <h3 style={{fontFamily:'Syne,sans-serif',marginBottom:18}}>Hardware</h3>
          {data.hwStack.map(([name,pct])=>(
            <div className="skill-row reveal" key={name}>
              <div className="skill-head"><span>{name}</span><span>{pct}%</span></div>
              <div className="skill-track"><div className="skill-fill" data-w={pct} style={{background:'var(--r2)'}}></div></div>
            </div>
          ))}
        </div>
        <div>
          <h3 style={{fontFamily:'Syne,sans-serif',marginBottom:18}}>Software</h3>
          {data.swStack.map(([name,pct])=>(
            <div className="skill-row reveal" key={name}>
              <div className="skill-head"><span>{name}</span><span>{pct}%</span></div>
              <div className="skill-track"><div className="skill-fill" data-w={pct} style={{background:'var(--r1)'}}></div></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Boards({data}){
  useReveal();
  return (
    <div className="page">
      <div className="label reveal">Hardware · Fabricated & prototyped</div>
      <h2 className="title reveal">PCB Boards</h2>
      <p className="sub reveal">Custom boards designed from schematic through layout to bring-up.</p>
      <div className="board-grid">
        {data.boards.map((b,i)=>(
          <div className="board-card reveal" key={i}>
            <div className="board-head">
              <div className="board-name">{b.name}</div>
              <div className="board-tag">{b.layers}</div>
            </div>
            <div className="board-desc">{b.desc}</div>
            <div className="board-meta"><span><b>MCU</b> {b.mcu}</span><span><b>I/O</b> {b.io}</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CardGrid({title,label,sub,items}){
  useReveal();
  return (
    <div className="page">
      <div className="label reveal">{label}</div>
      <h2 className="title reveal">{title}</h2>
      <p className="sub reveal">{sub}</p>
      <div className="card-grid">
        {items.map((it,i)=>(
          <div className="card reveal" key={i}>
            <div className="card-ico">{it.icon}</div>
            <h3>{it.title}</h3>
            <p>{it.desc}</p>
            {it.stack && <div className="tagrow">{it.stack.map(s=><span className="tag" key={s}>{s}</span>)}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function Contact({data}){
  const [form,setForm]=useState({name:'',email:'',subject:'',message:''});
  const [status,setStatus]=useState('');
  useReveal();
  async function submit(e){
    e.preventDefault();
    setStatus('Transmitting...');
    try{
      const res = await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)});
      const d = await res.json();
      setStatus(d.msg||'Sent!');
      setForm({name:'',email:'',subject:'',message:''});
    }catch(err){ setStatus('Error sending message.'); }
  }
  const p = data.profile;
  return (
    <div className="page">
      <div className="label reveal">Say hello</div>
      <h2 className="title reveal">Get In Touch</h2>
      <p className="sub reveal">Let's build something at the intersection of hardware and software.</p>
      <div className="contact-layout">
        <div className="reveal">
          <a className="c-item" href={"mailto:"+p.email}><div className="c-ico"><i className="fas fa-envelope"></i></div><div><div className="c-title">Email</div><div className="c-val">{p.email}</div></div></a>
          <a className="c-item" href={"tel:"+p.phone}><div className="c-ico"><i className="fas fa-phone-alt"></i></div><div><div className="c-title">Phone</div><div className="c-val">{p.phone}</div></div></a>
          <div className="c-item"><div className="c-ico"><i className="fas fa-map-marker-alt"></i></div><div><div className="c-title">Location</div><div className="c-val">{p.location}</div></div></div>
          <a className="c-item" href={p.linkedin} target="_blank"><div className="c-ico"><i className="fab fa-linkedin"></i></div><div><div className="c-title">LinkedIn</div><div className="c-val">Connect professionally</div></div></a>
          <div className="social-row">
            <a className="soc" href={p.github} target="_blank"><i className="fab fa-github"></i> GitHub</a>
            <a className="soc" href={p.linkedin} target="_blank"><i className="fab fa-linkedin"></i> LinkedIn</a>
          </div>
        </div>
        <form className="contact-box reveal" onSubmit={submit}>
          <input placeholder="Your name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/>
          <input placeholder="Your email" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/>
          <input placeholder="Subject" value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}/>
          <textarea placeholder="Your message" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} required></textarea>
          <button type="submit">Send Message</button>
          {status && <div className="status-msg">{status}</div>}
        </form>
      </div>
    </div>
  );
}

function App(){
  const [page,setPage] = useState('home');
  const [collapsed,setCollapsed] = useState(false);
  const [mobOpen,setMobOpen] = useState(false);
  const [data,setData] = useState(null);

  useEffect(()=>{ fetch('/api/data').then(r=>r.json()).then(setData); },[]);
  useEffect(()=>{ window.scrollTo(0,0); },[page]);

  if(!data) return <div style={{padding:60,color:'#8fae9c'}}>Booting...</div>;

  const pages = {
    home: <Home data={data} setPage={setPage}/>,
    skills: <Skills data={data}/>,
    boards: <Boards data={data}/>,
    circuits: <CardGrid title="Circuit Designs" label="Hardware · Schematics & modules" sub="Functional circuit blocks designed, simulated, and validated." items={data.circuits}/>,
    software: <CardGrid title="Software Builds" label="Software · Apps & pipelines" sub="Full-stack apps, dashboards, and ML pipelines that pair with the hardware above." items={data.software}/>,
    certs: <CardGrid title="Certifications" label="Verified Credentials" sub="Certifications across embedded systems, programming, and AI." items={data.certs}/>,
    contact: <Contact data={data}/>,
  };

  return (
    <React.Fragment>
      <ThreeBG/>
      <div className="mobbar">
        <button className="mobbtn" onClick={()=>setMobOpen(!mobOpen)}><i className="fas fa-bars"></i></button>
        <span style={{fontFamily:'Syne,sans-serif',fontWeight:800}}>Pranay V</span>
      </div>
      <Sidebar page={page} setPage={setPage} collapsed={collapsed} setCollapsed={setCollapsed} mobOpen={mobOpen} setMobOpen={setMobOpen}/>
      <div id="wrap" className={collapsed?'collapsed':''}>
        {pages[page]}
        <footer style={{textAlign:'center',padding:'30px',color:'#52685b',fontSize:'.78rem',fontFamily:'JetBrains Mono,monospace',borderTop:'1px solid var(--border)'}}>
          © 2026 Pranay V — Hardware + Software, built with React + Three.js, served by Express
        </footer>
      </div>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
</script>
</body>
</html>
`;

app.get("/", (req, res) => res.send(HTML));
app.listen(3000, () => console.log("✅ Electronics × Software portfolio running at http://localhost:3000"));