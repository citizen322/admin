const canvas = document.getElementById('bgfx');
const ctx = canvas.getContext('2d');
function resize(){ canvas.width = innerWidth; canvas.height = innerHeight }
addEventListener('resize', resize); resize();
let dots = Array.from({length: 60}, () => ({
  x: Math.random()*canvas.width,
  y: Math.random()*canvas.height,
  r: 1 + Math.random()*2,
  vx: (Math.random()-.5)*.2,
  vy: (Math.random()-.5)*.2
}));
function loop(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.globalAlpha = .6;
  for(const d of dots){
    d.x+=d.vx; d.y+=d.vy;
    if(d.x<0||d.x>canvas.width) d.vx*=-1;
    if(d.y<0||d.y>canvas.height) d.vy*=-1;
  }
  for(let i=0;i<dots.length;i++){
    for(let j=i+1;j<dots.length;j++){
      const a=dots[i], b=dots[j];
      const dx=a.x-b.x, dy=a.y-b.y, dist = Math.hypot(dx,dy);
      if(dist<140){
        ctx.strokeStyle = 'rgba(124,58,237,.15)';
        ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
      }
    }
  }
  for(const d of dots){
    ctx.beginPath();
    ctx.fillStyle='rgba(34,211,238,.5)';
    ctx.arc(d.x,d.y,d.r,0,Math.PI*2);
    ctx.fill();
  }
  requestAnimationFrame(loop);
}
loop();

const themeBtn = document.getElementById('theme');
themeBtn.addEventListener('click', () => {
  document.documentElement.classList.toggle('light');
});
document.getElementById('year').textContent = new Date().getFullYear();

const cp = document.getElementById('copyEmail');
cp?.addEventListener('click', async () => {
  const email = cp.dataset.email || '';
  try {
    await navigator.clipboard.writeText(email);
    cp.textContent = 'Скопировано ✓';
    setTimeout(()=>cp.textContent='Скопировать email',1500);
  } catch(e){
    alert(email);
  }
});

document.getElementById('dlMediakit')?.addEventListener('click', (e)=>{
  e.preventDefault();
  const blob = new Blob(['%PDF-1.4\n%Медиакит вне онлайна\n'], {type:'application/pdf'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'mediakit.pdf'; a.click();
  setTimeout(()=>URL.revokeObjectURL(url), 1000);
});
