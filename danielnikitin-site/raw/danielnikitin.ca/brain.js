/* Ambient neuron background, shared by every page.
   Fix: links used to be re-rolled with Math.random() every frame, so cluster-to-ambient
   links popped on and off. Now each pair has a fixed eligibility, and its visibility
   eases in and out, so nothing flickers. */
(function(){
  const canvas = document.getElementById('brain-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const portrait = document.querySelector('.portrait-frame');
  let W, H, nodes = [], strength, eligible;
  const mouse = { x:-9999, y:-9999, on:false };

  function build(){
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    canvas.width = W*dpr; canvas.height = H*dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const small = W < 700;
    nodes = [];
    if (portrait){
      const R = Math.min(W,H)*0.16, N = small ? 20 : 34;
      for (let i=0;i<N;i++){
        const t = i/N*Math.PI*2, lobe = 1 + 0.16*Math.sin(t*5) + 0.10*Math.sin(t*9+1);
        nodes.push({ cluster:true, ox:Math.cos(t)*R*lobe*0.95, oy:Math.sin(t)*R*lobe*0.72,
                     x:W*0.78, y:H*0.34, r:1.6+Math.random()*1.2, ph:Math.random()*6.28 });
      }
    }
    const A = portrait ? (small ? 18 : 40) : (small ? 26 : 50);
    for (let i=0;i<A;i++){
      const x = Math.random()*W, y = Math.random()*H;
      nodes.push({ cluster:false, bx:x, by:y, x, y, r:1+Math.random()*1.1, ph:Math.random()*6.28 });
    }
    const n = nodes.length;
    strength = new Float32Array(n*n);
    eligible = new Uint8Array(n*n);
    for (let i=0;i<n;i++) for (let j=i+1;j<n;j++){
      const mixed = nodes[i].cluster !== nodes[j].cluster;
      eligible[i*n+j] = (!mixed || Math.random() < 0.15) ? 1 : 0;   // decided once, never re-rolled
    }
  }

  addEventListener('resize', build);
  addEventListener('mousemove', e => { mouse.x=e.clientX; mouse.y=e.clientY; mouse.on=true; });
  document.addEventListener('mouseleave', () => { mouse.on=false; });

  let t = 0;
  function tick(){
    t += reduce ? 0.002 : 0.006;
    ctx.clearRect(0,0,W,H);
    let cx = 0, cy = 0;
    if (portrait){ const r = portrait.getBoundingClientRect(); cx = r.left+r.width/2; cy = r.top+r.height/2; }

    for (const n of nodes){
      const amp = n.cluster ? 3.5 : 10;
      let tx = (n.cluster ? cx+n.ox : n.bx) + Math.sin(t*1.3+n.ph)*amp;
      let ty = (n.cluster ? cy+n.oy : n.by) + Math.cos(t*1.1+n.ph)*amp;
      if (mouse.on && !reduce){
        const dx = tx-mouse.x, dy = ty-mouse.y, d = Math.hypot(dx,dy);
        if (d < 130){ const f = (1-d/130)*22; tx += dx/(d||1)*f; ty += dy/(d||1)*f; }
      }
      n.x += (tx-n.x)*0.06; n.y += (ty-n.y)*0.06;
    }

    const n = nodes.length;
    for (let i=0;i<n;i++) for (let j=i+1;j<n;j++){
      if (!eligible[i*n+j]) continue;
      const a = nodes[i], b = nodes[j];
      const lim = (a.cluster && b.cluster) ? 120 : (portrait ? 192 : 130);
      const d = Math.hypot(a.x-b.x, a.y-b.y);
      const k = i*n+j;
      strength[k] += ((d < lim ? 1 : 0) - strength[k]) * 0.08;   // eased fade, not a hard on/off
      if (strength[k] < 0.01) continue;
      const near = mouse.on && (Math.hypot(a.x-mouse.x,a.y-mouse.y) < 140 || Math.hypot(b.x-mouse.x,b.y-mouse.y) < 140);
      const alpha = Math.max(0, 1-d/lim) * (a.cluster && b.cluster ? 0.5 : 0.22) * strength[k];
      ctx.strokeStyle = near ? `rgba(232,163,61,${Math.min(alpha*2.2,0.85)})` : `rgba(124,140,255,${alpha})`;
      ctx.lineWidth = near ? 1.1 : 0.6;
      ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
    }

    for (const p of nodes){
      const near = mouse.on && Math.hypot(p.x-mouse.x,p.y-mouse.y) < 140;
      ctx.beginPath(); ctx.arc(p.x, p.y, near ? p.r*2.2 : p.r, 0, 6.2832);
      ctx.fillStyle = near ? '#E8A33D' : (p.cluster ? 'rgba(237,234,227,0.55)' : 'rgba(237,234,227,0.28)');
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  build(); requestAnimationFrame(tick);
})();
