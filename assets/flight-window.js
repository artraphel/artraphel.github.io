(() => {
 'use strict';
 function init(){
  const signature=document.querySelector('.literary-signature');
  const map=document.querySelector('[data-journey-map]');
  if(!signature||!map||document.querySelector('.rf-flight'))return;
  // Existing map, signature SVG and nebula nodes are reused, never cloned.
  const host=document.createElement('div');host.className='rf-flight';
  host.innerHTML=`<div class="rf-flight-stage"><div class="rf-flight-backdrop" aria-hidden="true"></div><div class="rf-flight-window" aria-hidden="true"><div class="rf-flight-sky"><canvas class="rf-flight-cloud-canvas"></canvas><div class="rf-flight-glass"></div></div></div><div class="rf-flight-dust" aria-hidden="true"></div><div class="rf-flight-copy"></div><div class="rf-flight-mist rf-flight-mist--left" aria-hidden="true"></div><div class="rf-flight-mist rf-flight-mist--right" aria-hidden="true"></div><div class="rf-flight-caption"><em>A little closer to Europe</em><span>向下捲動 · 穿過雲海 ↓</span><a class="rf-flight-skip" href="#journey-map">直接探索地圖 ↗</a></div></div>`;
  signature.before(host);host.querySelector('.rf-flight-copy').append(signature);
  const textWrap=document.createElement('div');textWrap.className='rf-flight-text';
  [...signature.children].filter(el=>!el.classList.contains('rf-nebula-layer')).forEach(el=>textWrap.append(el));signature.append(textWrap);
  const stage=host.firstElementChild,win=host.querySelector('.rf-flight-window');
  const backdrop=host.querySelector('.rf-flight-backdrop'),copy=textWrap;
  const dust=signature.querySelector(':scope > .rf-nebula-layer')||host.querySelector('.rf-flight-dust'),caption=host.querySelector('.rf-flight-caption');
  const mistL=host.querySelector('.rf-flight-mist--left'),mistR=host.querySelector('.rf-flight-mist--right');
  const sky=host.querySelector('.rf-flight-sky'),canvas=host.querySelector('canvas');
  const ctx=canvas.getContext('2d');const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let seed=47;function random(){seed=(seed*16807)%2147483647;return(seed-1)/2147483646;}
  // Keep the original canvas in its original host: asynchronous image loading,
  // WebGL setup, visibility and reduced-motion handling all continue unchanged.
  if(!signature.querySelector(':scope > .rf-nebula-layer')){
   const fallback=document.createElement('div');fallback.className='rf-flight-single-fallback';dust.append(fallback);
  }
  // Same visual field, with a deforming SVG fallback for browsers without WebGL.
  const waveSVG=document.createElementNS('http://www.w3.org/2000/svg','svg');
  waveSVG.setAttribute('aria-hidden','true');waveSVG.setAttribute('width','0');waveSVG.setAttribute('height','0');
  waveSVG.style.cssText='position:absolute;pointer-events:none;overflow:hidden';
  waveSVG.innerHTML=`<defs><filter id="rf-flight-wave-v3" x="-12%" y="-12%" width="124%" height="124%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".006 .012" numOctaves="2" seed="7" result="current"><animate attributeName="baseFrequency" dur="22s" values=".006 .012;.009 .009;.005 .014;.006 .012" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="current" scale="30" xChannelSelector="R" yChannelSelector="G"><animate attributeName="scale" dur="18s" values="20;34;24;20" repeatCount="indefinite"/></feDisplacementMap></filter></defs>`;
  host.prepend(waveSVG);
  signature.style.setProperty('--rf-wave-filter',`url("${location.href.split('#')[0]}#rf-flight-wave-v3")`);
  // Keep v1's cloud texture seed unchanged while removing its duplicate stars.
  for(let i=0;i<240;i++)random();
  // Soft, layered cloud puffs: generated locally, no video or external cloud assets.
  function cloudSheet(){
   const c=document.createElement('canvas');c.width=960;c.height=600;const g=c.getContext('2d');
   if(!g)return c;
   for(let pass=0;pass<2;pass++)for(let i=0;i<80;i++){
    const x=random()*1100-70,y=150+random()*460,r=40+random()*140;
    const grad=g.createRadialGradient(x-r*.12,y-r*.22,0,x,y,r);
    const rgb=pass?'255,253,247':'157,181,197';
    grad.addColorStop(0,`rgba(${rgb},${pass?.44:.18})`);grad.addColorStop(.42,`rgba(${rgb},${pass?.23:.1})`);grad.addColorStop(1,`rgba(${rgb},0)`);
    g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2);
   }return c;
  }
  const sheets=[cloudSheet(),cloudSheet(),cloudSheet()];
  mistL.style.backgroundImage=`url("${sheets[0].toDataURL()}")`;
  mistR.style.backgroundImage=`url("${sheets[1].toDataURL()}")`;
  let active=false,frame=0,last=0,t=0,p=0,start=0,range=1,px=0,py=0,disposed=false;
  const clamp=v=>Math.min(1,Math.max(0,v));
  function smooth(a,b,v){const x=clamp((v-a)/(b-a));return x*x*(3-2*x);}
  function measure(){
   if(disposed)return;
   const box=host.getBoundingClientRect();start=box.top+scrollY;
   range=Math.max(1,host.offsetHeight-stage.offsetHeight);
   canvas.width=360;canvas.height=540;update();
  }
  function update(){
   p=clamp((scrollY-start)/range);
   if(reduced.matches){stage.style.opacity='1';return;}
   const zoom=smooth(.08,.78,p);
   const scale=1+(Math.max(innerWidth/220,innerHeight/310)*1.65-1)*zoom;
   win.style.transform=`translate(calc(-50% + ${px*(1-zoom)}px),calc(-50% + ${py*(1-zoom)}px)) scale(${scale})`;
   win.style.opacity=String((.38+.62*smooth(0,.18,p))*(1-smooth(.65,.84,p)));
   copy.style.opacity=String(1-smooth(.06,.28,p));
   copy.style.transform=`translateY(${-p*60}px)`;
   backdrop.style.opacity=String(1-smooth(.58,.9,p));
   dust.style.opacity=String(1-smooth(.43,.82,p));
   dust.style.transform=`scale(${1+zoom*.3})`;
   caption.style.opacity=String(1-smooth(.08,.27,p));
   caption.style.visibility=p>.3?'hidden':'visible';
   const fog=smooth(.35,.62,p)*(1-smooth(.72,.99,p));
   mistL.style.opacity=String(fog);mistR.style.opacity=String(fog*.92);
   const spread=smooth(.6,1,p);
   mistL.style.transform=`translate(${-spread*48}%,${-spread*15}%) scale(${1+spread*.15})`;
   mistR.style.transform=`translate(${spread*48}%,${spread*12}%) scaleX(-1)`;
   stage.style.opacity=String(1-smooth(.93,1,p));
  }
  function render(now){
   frame=0;if(!active||document.hidden||reduced.matches||disposed)return;
   if(now-last>40){
    t+=Math.min((now-last)/1000,.08);last=now;
    if(ctx){const w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);
     for(let i=0;i<sheets.length;i++){
      ctx.globalAlpha=[.5,.7,.9][i];const width=w*(2.1+i*.4),height=h*(.55+i*.12);
      const x=-width*.3+Math.sin(t*(.03+i*.015)+i*2)*w*.2;
      ctx.drawImage(sheets[i],x,h*(.13+i*.2)+Math.sin(t*.06+i)*8,width,height);
     }ctx.globalAlpha=1;
    }
   }frame=requestAnimationFrame(render);
  }
  function wake(){if(active&&!document.hidden&&!reduced.matches&&!frame){last=performance.now();frame=requestAnimationFrame(render);}}
  let scrollFrame=0;function onScroll(){if(!scrollFrame)scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;update();});}
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',measure,{passive:true});
  const resizeObserver='ResizeObserver'in window?new ResizeObserver(measure):null;
  resizeObserver?.observe(host);
  // Measure again after fonts and the existing map scripts finish layout.
  document.fonts?.ready.then(measure);measure();
  let observer;if('IntersectionObserver'in window){observer=new IntersectionObserver(entries=>{
   active=entries[0].isIntersecting;stage.classList.toggle('rf-flight-paused',!active);if(active)wake();else{cancelAnimationFrame(frame);frame=0;}
  });observer.observe(host);}else{active=true;wake();}
  function pointerMove(e){if(!active||e.pointerType!=='mouse')return;px=(e.clientX/innerWidth-.5)*10;py=(e.clientY/innerHeight-.5)*8;onScroll();}
  window.addEventListener('pointermove',pointerMove,{passive:true});
  // Pointer events stay with the original page; only the skip link is interactive.
  host.querySelector('.rf-flight-skip').addEventListener('click',e=>{
   e.preventDefault();map.scrollIntoView({behavior:'instant',block:'start'});
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else wake();});
  reduced.addEventListener('change',()=>{cancelAnimationFrame(frame);frame=0;measure();wake();});
  window.addEventListener('pageshow',()=>{measure();wake();});
  window.addEventListener('pagehide',()=>{cancelAnimationFrame(frame);frame=0;});
  // Optional live removal for preview/debugging; production rollback is deleting this block.
  window.rafaelFlightV1={remove(){disposed=true;cancelAnimationFrame(frame);cancelAnimationFrame(scrollFrame);observer?.disconnect();resizeObserver?.disconnect();textWrap.replaceWith(...textWrap.childNodes);dust.style.removeProperty('opacity');dust.style.removeProperty('transform');window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',measure);window.removeEventListener('pointermove',pointerMove);host.before(signature);host.remove();document.querySelector('#rf-flight-style-v1')?.remove();delete window.rafaelFlightV1;}};
 }
 if(document.readyState==='complete')requestAnimationFrame(init);
 else window.addEventListener('load',()=>requestAnimationFrame(init),{once:true});
})();
