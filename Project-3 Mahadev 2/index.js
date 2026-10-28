const c=document.getElementById("canvas"),x=c.getContext("2d",{alpha:false});
const img=new Image();img.src="mahadev-source.png";
let W,H,D=1,t=0,particles=[],dust=[],mode="form",burst=0;
let mouse={x:-9999,y:-9999};
function resize(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D;c.style.width=W+"px";c.style.height=H+"px";x.setTransform(D,0,0,D,0,0);if(particles.length)targets()} addEventListener("resize",resize);
addEventListener("pointermove",e=>{mouse.x=e.clientX;mouse.y=e.clientY});addEventListener("pointerleave",()=>{mouse.x=-9999});
const rnd=(a,b)=>a+Math.random()*(b-a);
function targets(){const fit=Math.min(W/img.naturalWidth*.86,H/img.naturalHeight*.9),dw=img.naturalWidth*fit,dh=img.naturalHeight*fit,ox=(W-dw)/2,oy=(H-dh)/2;for(const q of particles){q.tx=ox+q.sx*fit;q.ty=oy+q.sy*fit}}
function build(){
 const o=document.createElement("canvas"),fit=Math.min(W/img.naturalWidth*.86,H/img.naturalHeight*.9),dw=Math.floor(img.naturalWidth*fit),dh=Math.floor(img.naturalHeight*fit);o.width=dw;o.height=dh;
 const z=o.getContext("2d");z.drawImage(img,0,0,dw,dh);const a=z.getImageData(0,0,dw,dh).data;
 const desired=Math.min(24000,Math.max(8000,Math.floor(W*H/45))),step=Math.max(2,Math.sqrt(dw*dh/desired));particles=[];
 for(let yy=0;yy<dh;yy+=step)for(let xx=0;xx<dw;xx+=step){let i=(Math.floor(yy)*dw+Math.floor(xx))*4,r=a[i],g=a[i+1],b=a[i+2],al=a[i+3];if(al<25||(r+g+b)<20)continue;
  let sx=xx/fit,sy=yy/fit,tx=(W-dw)/2+xx,ty=(H-dh)/2+yy;
  particles.push({x:tx+rnd(-180,180),y:ty+rnd(-180,180),tx,ty,sx,sy,r,g,b,size:rnd(.45,1.9),seed:rnd(0,1000),speed:rnd(.4,1.4)});
 }}
function bg(){
 const g=x.createRadialGradient(W/2,H*.48,0,W/2,H*.48,Math.max(W,H)*.75);g.addColorStop(0,"#142541");g.addColorStop(.5,"#071123");g.addColorStop(1,"#01030a");x.fillStyle=g;x.fillRect(0,0,W,H);
 for(const q of dust){let px=q.px*W+Math.sin(t*q.s)*8,py=q.py*H+Math.cos(t*q.s)*5;x.fillStyle=`rgba(210,230,255,${q.a})`;x.beginPath();x.arc(px,py,q.r,0,Math.PI*2);x.fill()}
}
function aura(){let R=Math.min(W,H)*.48,g=x.createRadialGradient(W/2,H*.48,0,W/2,H*.48,R);g.addColorStop(0,"rgba(90,180,255,.14)");g.addColorStop(.45,"rgba(60,110,230,.05)");g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.beginPath();x.arc(W/2,H*.48,R,0,Math.PI*2);x.fill()}
function draw(){
 t+=.016;bg();aura();x.globalCompositeOperation="screen";
 for(const q of particles){
  let tx=q.tx,ty=q.ty;
  if(mode==="explode"){let ang=q.seed+t*(.2+q.speed*.15),rr=150+q.seed%500;tx+=Math.cos(ang)*rr;ty+=Math.sin(ang)*rr*.65}
  q.x+=(tx-q.x)*(.045+(mode==="explode"?0:.025));q.y+=(ty-q.y)*(.045+(mode==="explode"?0:.025));
  let dx=q.x-mouse.x,dy=q.y-mouse.y,dist=Math.hypot(dx,dy);if(dist<120){let f=(120-dist)/120;q.x+=dx/(dist||1)*f*26;q.y+=dy/(dist||1)*f*26}
  let shimmer=.65+.35*Math.sin(t*q.speed+q.seed);x.fillStyle=`rgba(${q.r},${q.g},${q.b},${.35+.55*shimmer})`;x.beginPath();x.arc(q.x,q.y,q.size,0,Math.PI*2);x.fill();
 }
 x.globalCompositeOperation="source-over";
 let ex=W/2,ey=H*.33,gl=.5+.5*Math.sin(t*3.2);x.save();x.shadowColor=`rgba(255,80,55,${gl})`;x.shadowBlur=25+20*gl;x.fillStyle=`rgba(255,90,60,${.35+.5*gl})`;x.beginPath();x.ellipse(ex,ey,5,15,0,0,Math.PI*2);x.fill();x.restore();
 if(burst>0){x.strokeStyle=`rgba(180,225,255,${burst*.5})`;x.lineWidth=2;x.beginPath();x.arc(W/2,H/2,80+(1-burst)*Math.min(W,H)*.45,0,Math.PI*2);x.stroke();burst*=.96}
 requestAnimationFrame(draw)
}
dust=Array.from({length:650},()=>({px:Math.random(),py:Math.random()*.9,r:rnd(.3,1.7),a:rnd(.05,.35),s:rnd(.2,1.2)}));
document.getElementById("reform").onclick=()=>{mode="form";burst=1;for(const q of particles){q.x+=rnd(-250,250);q.y+=rnd(-250,250)}};
document.getElementById("explode").onclick=()=>{mode="explode";burst=1};
resize();img.onload=()=>{build();targets();draw()};
