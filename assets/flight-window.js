(() => {
 'use strict';
 function init(){
  const signature=document.querySelector('.literary-signature');
  const map=document.querySelector('[data-journey-map]');
  if(!signature||!map||document.querySelector('.rf-flight'))return;
  // Existing map, signature SVG and nebula nodes are reused, never cloned.
  const host=document.createElement('div');host.className='rf-flight';
  host.innerHTML=`<div class="rf-flight-stage"><div class="rf-flight-backdrop" aria-hidden="true"></div><div class="rf-flight-window" aria-hidden="true"><div class="rf-flight-sky"><canvas class="rf-flight-cloud-canvas"></canvas><svg class="rf-flight-plane" viewBox="0 0 260 266" fill="none" aria-hidden="true" overflow="hidden"><defs><filter id="rf7-left-wing-soften" x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur stdDeviation=".42"/></filter><linearGradient id="rf7-wing" x1="0%" y1="0%" x2="85%" y2="100%"><stop stop-color="#465961" stop-opacity=".15"/><stop offset=".72" stop-color="#ede2cc" stop-opacity=".04"/><stop offset="1" stop-color="#67777b" stop-opacity=".11"/></linearGradient><linearGradient id="rf7-skin" x1="0%" x2="100%" y1="0%" y2="0%"><stop stop-color="#685b54" stop-opacity=".14"/><stop offset=".35" stop-color="#fffaf1" stop-opacity=".16"/><stop offset=".68" stop-color="#fffaf1" stop-opacity=".025"/><stop offset="1" stop-color="#5b6669" stop-opacity=".13"/></linearGradient><linearGradient id="rf7-tip" x1="0%" x2="100%" y1="0%" y2="100%"><stop stop-color="#ac9274" stop-opacity=".08"/><stop offset=".66" stop-color="#7e6a5b" stop-opacity=".15"/><stop offset="1" stop-color="#46565a" stop-opacity=".4"/></linearGradient><clipPath id="rf7-nacelle-visible" clipPathUnits="userSpaceOnUse"><path d="M149 80h27v35l-27-19z"/></clipPath><mask id="rf7-open-air" maskUnits="userSpaceOnUse" x="0" y="0" width="260" height="266"><path d="M0 0h260v266H0z" fill="white"/><path d="M130 4c-3.3 0-7 8-9 18-2.4 11-3.2 22-3.2 34v144c0 12 1.8 19 4.3 27l5.1 19 2.8 14 2.8-14 5.1-19c2.5-8 4.3-15 4.3-27V56c0-12-.8-23-3.2-34C137 12 133.3 4 130 4Z" fill="black"/></mask></defs><g mask="url(#rf7-open-air)"><g transform="translate(260 0) scale(-1 1)" filter="url(#rf7-left-wing-soften)"><g fill="none" stroke="#665b54" stroke-linejoin="round" stroke-linecap="round"><!-- Wing planform: long elliptical blend into upward-curving tip. --><path d="M140.5 87c3 6 7 10 14 15l71 53c11 8 20 14 25 20 3 4 4.9 9 4.2 13.5-1.6-4.2-3.8-6.1-7.1-7.4l-80.9-33.9q-11.7-3.1-26.2-3.3Z" fill="url(#rf7-wing)" stroke-width=".94"/><!-- Inner and outer Fowler flaps; hinge, gaps and track fairings. --><path d="M142 133.6q14 0 25 2l1.7 11.4q-11.6-2.7-26.7-3.1Z" fill="#766557" fill-opacity=".065" stroke-width=".77"/><path d="m170.5 136.8 52.7 22.4 3 11.9-54.8-23.2Z" fill="#766557" fill-opacity=".065" stroke-width=".77"/><path d="m145 138.9 19.5 1.3m8.7 2.8 48.2 20.6m-71.1-20.1q-.1 4.3 1.1 5.4.9-.5 1.2-4.7m14.3 2.1q-.2 4.4.9 5.4 1.1-.5 1.4-4.5m15.5 6.2q-.1 4.8 1.2 6.3 1-.7 1.3-5.3m14 5.9q0 4.4 1.2 5.9.9-.7 1.2-4.9m12.3 5q.2 4.2 1.4 5.3.9-.6 1.1-4.1" stroke-width=".58"/><path d="m225 160.3 18.3 10.2 3.4 8.5-18.8-8.1m-82.7-73.2c9 8 25 18 39 29l39 29m-75.8-34.1 14.8 1.1 10.5 4.5-2.7 7m4.4-6.2 8.2 4-2.4 6.4m4.3-5.4 9.2 4.8-2.2 5.8" stroke-width=".58" opacity=".78"/><path d="M235 163c13.5 9.1 19.5 15.1 19.7 25.5-2.3-5.1-4.6-6.1-9.1-8.1 1.4-4.8-3.5-10.1-10.6-17.4Z" fill="url(#rf7-tip)" stroke="#746152" stroke-width=".7"/><path d="M240.4 167.6c8.4 5.7 12.4 10.7 13.6 17.6m-9.1-10.7q3.2 1.9 5.6 5.8" stroke="#948269" stroke-width=".62"/><path d="M134 222q14 10 28 21c4 4 5 8 6 16-4-2-7-4-12-6l-21-8Z" fill="url(#rf7-wing)" stroke-width=".8"/><path d="M137 237q14 9 27 19" stroke-width=".62"/><g clip-path="url(#rf7-nacelle-visible)"><path d="M156 123C152 119 153 106 153 99v-9q6-3 16-1c2 1 3 4 3 8 1 10-1 19-6 23l-4 2Z" fill="url(#rf7-skin)" stroke-width=".91"/><path d="M153.6 93.1q7.8-3.3 17.1-1.7m-15.4 3.2q-1.1 10.6.6 18.2m14.1-18.2q1.3 11.9-2.7 20.7m-11.7 2.2q3.2 2.1 9.4.4" stroke-width=".6" opacity=".87"/></g></g></g><g fill="none" stroke="#665b54" stroke-linejoin="round" stroke-linecap="round"><!-- Wing planform: long elliptical blend into upward-curving tip. --><path d="M140.5 87c3 6 7 10 14 15l71 53c11 8 20 14 25 20 3 4 4.9 9 4.2 13.5-1.6-4.2-3.8-6.1-7.1-7.4l-80.9-33.9q-11.7-3.1-26.2-3.3Z" fill="url(#rf7-wing)" stroke-width=".94"/><!-- Inner and outer Fowler flaps; hinge, gaps and track fairings. --><path d="M142 133.6q14 0 25 2l1.7 11.4q-11.6-2.7-26.7-3.1Z" fill="#766557" fill-opacity=".065" stroke-width=".77"/><path d="m170.5 136.8 52.7 22.4 3 11.9-54.8-23.2Z" fill="#766557" fill-opacity=".065" stroke-width=".77"/><path d="m145 138.9 19.5 1.3m8.7 2.8 48.2 20.6m-71.1-20.1q-.1 4.3 1.1 5.4.9-.5 1.2-4.7m14.3 2.1q-.2 4.4.9 5.4 1.1-.5 1.4-4.5m15.5 6.2q-.1 4.8 1.2 6.3 1-.7 1.3-5.3m14 5.9q0 4.4 1.2 5.9.9-.7 1.2-4.9m12.3 5q.2 4.2 1.4 5.3.9-.6 1.1-4.1" stroke-width=".58"/><path d="m225 160.3 18.3 10.2 3.4 8.5-18.8-8.1m-82.7-73.2c9 8 25 18 39 29l39 29m-75.8-34.1 14.8 1.1 10.5 4.5-2.7 7m4.4-6.2 8.2 4-2.4 6.4m4.3-5.4 9.2 4.8-2.2 5.8" stroke-width=".58" opacity=".78"/><path d="M235 163c13.5 9.1 19.5 15.1 19.7 25.5-2.3-5.1-4.6-6.1-9.1-8.1 1.4-4.8-3.5-10.1-10.6-17.4Z" fill="url(#rf7-tip)" stroke="#746152" stroke-width=".7"/><path d="M240.4 167.6c8.4 5.7 12.4 10.7 13.6 17.6m-9.1-10.7q3.2 1.9 5.6 5.8" stroke="#948269" stroke-width=".62"/><path d="M134 222q14 10 28 21c4 4 5 8 6 16-4-2-7-4-12-6l-21-8Z" fill="url(#rf7-wing)" stroke-width=".8"/><path d="M137 237q14 9 27 19" stroke-width=".62"/><g clip-path="url(#rf7-nacelle-visible)"><path d="M156 123C152 119 153 106 153 99v-9q6-3 16-1c2 1 3 4 3 8 1 10-1 19-6 23l-4 2Z" fill="url(#rf7-skin)" stroke-width=".91"/><path d="M153.6 93.1q7.8-3.3 17.1-1.7m-15.4 3.2q-1.1 10.6.6 18.2m14.1-18.2q1.3 11.9-2.7 20.7m-11.7 2.2q3.2 2.1 9.4.4" stroke-width=".6" opacity=".87"/></g></g></g><path d="M130 4c-3.3 0-7 8-9 18-2.4 11-3.2 22-3.2 34v144c0 12 1.8 19 4.3 27l5.1 19 2.8 14 2.8-14 5.1-19c2.5-8 4.3-15 4.3-27V56c0-12-.8-23-3.2-34C137 12 133.3 4 130 4Z" fill="url(#rf7-skin)" stroke="#665951" stroke-width=".94"/><!-- A350’s swept cockpit glazing and external tail only, not a cabin plan. --><path d="M122.2 19.4q3.7-8 7.8-8 4.1 0 7.8 8l-1.2 2.5q-3.2-5.7-6.6-5.7-3.4 0-6.6 5.7Z" fill="#4c4d4f" fill-opacity=".82"/><path d="M130 12.5v3.2m-3.2-1.4.4 2.4m6-2.4-.4 2.4" stroke="#f2ece0" stroke-width=".44" stroke-opacity=".8"/><path d="M130 230q-1.5 3-2.2 9.5l1.6 20.5h1.2l1.6-20.5q-.7-6.5-2.2-9.5Z" fill="url(#rf7-tip)" stroke="#786251" stroke-width=".65"/><path d="M119 45q.5-6 1.7-10m18.6 0q1.2 4 1.7 10" stroke="#f5eee1" stroke-opacity=".65" stroke-width=".5"/></svg><div class="rf-flight-glass"></div><div class="rf-flight-shade"><span class="rf-flight-shade-grip"></span></div></div></div><div class="rf-flight-dust" aria-hidden="true"></div><div class="rf-flight-copy"></div><div class="rf-flight-mist rf-flight-mist--left" aria-hidden="true"></div><div class="rf-flight-mist rf-flight-mist--right" aria-hidden="true"></div><div class="rf-flight-caption"><em>A little closer to Europe</em><span>向下捲動 · 拉開舷窗 ↓</span><a class="rf-flight-skip" href="#journey-map">直接探索地圖 ↗</a></div></div>`;
  signature.before(host);host.querySelector('.rf-flight-copy').append(signature);
  const textWrap=document.createElement('div');textWrap.className='rf-flight-text';
  [...signature.children].filter(el=>!el.classList.contains('rf-nebula-layer')).forEach(el=>textWrap.append(el));signature.append(textWrap);
  const stage=host.firstElementChild,win=host.querySelector('.rf-flight-window');
  const backdrop=host.querySelector('.rf-flight-backdrop'),copy=textWrap;
  const dust=signature.querySelector(':scope > .rf-nebula-layer')||host.querySelector('.rf-flight-dust'),caption=host.querySelector('.rf-flight-caption');
  const mistL=host.querySelector('.rf-flight-mist--left'),mistR=host.querySelector('.rf-flight-mist--right');
  const passage=document.createElement('canvas');passage.className='rf-flight-cloud-passage';
  passage.setAttribute('aria-hidden','true');stage.insertBefore(passage,caption);
  const passageCtx=passage.getContext('2d');
  const sky=host.querySelector('.rf-flight-sky'),canvas=host.querySelector('canvas');
  const shade=win.querySelector('.rf-flight-shade'),plane=win.querySelector('.rf-flight-plane');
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
  function cloudSheet(white=false){
   const c=document.createElement('canvas');c.width=960;c.height=600;const g=c.getContext('2d');
   if(!g)return c;
   for(let pass=0;pass<2;pass++)for(let i=0;i<80;i++){
    const x=random()*1100-70,y=150+random()*460,r=40+random()*140;
    const grad=g.createRadialGradient(x-r*.12,y-r*.22,0,x,y,r);
    const rgb=pass?(white?'255,255,255':'255,253,247'):(white?'177,190,199':'157,181,197');
    grad.addColorStop(0,`rgba(${rgb},${pass?.44:.18})`);grad.addColorStop(.42,`rgba(${rgb},${pass?.23:.1})`);grad.addColorStop(1,`rgba(${rgb},0)`);
    g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2);
   }
   if(white){
    // Feather all four sprite edges so overlapping banks never reveal rectangles.
    g.globalCompositeOperation='destination-in';g.setTransform(480,0,0,300,480,300);
    const edge=g.createRadialGradient(0,0,.22,0,0,1);edge.addColorStop(0,'#fff');edge.addColorStop(.52,'#fff');edge.addColorStop(1,'transparent');
    g.fillStyle=edge;g.fillRect(-1,-1,2,2);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';
   }return c;
  }
  const sheets=[cloudSheet(),cloudSheet(),cloudSheet()];
  const whiteCloud=cloudSheet(true);
  // Fixed cloud banks become nearer and move beyond the lens as the page descends.
  // The effect is scroll-driven: no video, added network request or perpetual loop.
  const cloudBanks=[[-.76,-.45,.9],[.72,-.48,1],[-.9,.1,1.05],[.86,.08,.94],[-.63,.56,1.1],[.66,.58,1.12],[.03,-.68,1.12],[0,.74,1.2],[-.96,-.18,.78],[.98,.32,.82]];
  function drawPassage(){
   if(!passageCtx)return;
   const g=passageCtx,w=passage.width,h=passage.height;
   g.clearRect(0,0,w,h);
   if(reduced.matches||p<=.46||p>=1)return;
   const travel=smooth(.46,.99,p),density=smooth(.46,.62,p)*(1-smooth(.87,1,p));
   const depth=.62+travel*2.75;
   for(const [u,v,size] of cloudBanks){
    const cw=w*(.77+travel*.95)*size,ch=cw*.625;
    const x=w*(.5+u*depth*.49),y=h*(.64-travel*.32+v*depth*.48);
    g.globalAlpha=density;
    g.drawImage(whiteCloud,x-cw*.5,y-ch*.5,cw,ch);
   }
   // A nearer, central veil passes overhead first, opening the view down to the map.
   const veil=density*(1-smooth(.66,.88,p));
   g.globalAlpha=veil*.86;
   const cw=w*(1.15+travel*2.2),ch=cw*.625;
   g.drawImage(whiteCloud,w*.5-cw*.5,h*(.7-travel*.85)-ch*.5,cw,ch);
   g.globalAlpha=1;
  }
  mistL.style.backgroundImage=`url("${whiteCloud.toDataURL()}")`;
  mistR.style.backgroundImage=`url("${whiteCloud.toDataURL()}")`;
  let active=false,frame=0,last=0,t=0,p=0,start=0,range=1,px=0,py=0,planeBase=100,disposed=false;
  const clamp=v=>Math.min(1,Math.max(0,v));
  function smooth(a,b,v){const x=clamp((v-a)/(b-a));return x*x*(3-2*x);}
  function measure(){
   if(disposed)return;
   const box=host.getBoundingClientRect();start=box.top+scrollY;
   range=Math.max(1,host.offsetHeight-stage.offsetHeight);
   canvas.width=360;canvas.height=540;planeBase=Math.max(1,plane.clientWidth);
   const resolution=Math.min(devicePixelRatio||1,1.25);
   passage.width=Math.round(stage.clientWidth*resolution);passage.height=Math.round(stage.clientHeight*resolution);update();
  }
  function update(){
   // Keep the original window/plane timing, then give the cloud descent more scroll.
   const travelled=Math.max(0,scrollY-start);
   const originalRange=stage.offsetHeight*(innerWidth<=680?1.05:1.3);
   const cloudStart=Math.min(range,originalRange*.62);
   p=travelled<=cloudStart?clamp(travelled/originalRange):.62+.38*clamp((travelled-cloudStart)/Math.max(1,range-cloudStart));
   if(reduced.matches){stage.style.opacity='1';drawPassage();return;}
   const zoom=smooth(.11,.79,p);
   const shutter=smooth(.045,.27,p);
   shade.style.transform=`translateY(${-74-shutter*33}%)`;
   const fly=smooth(.25,.64,p);
   const scale=1+(Math.max(innerWidth/220,innerHeight/310)*1.65-1)*zoom;
   // Show the complete A350 outline; its left wing fades softly into the air.
   const cropWidth=Math.min(innerWidth*(innerWidth<=680?.9:.62),innerHeight*.64);
   const tx=-innerWidth*(innerWidth<=680?.025:.065)/scale;
   const ty=innerHeight*(.80-fly*1.60)/scale;
   const apparentSize=(.91+fly*.09)*cropWidth/(planeBase*scale);
   plane.style.transform=`translate(-50%,-50%) translate(${tx}px,${ty}px) scale(${apparentSize})`;
   plane.style.opacity=String(.92*smooth(.275,.345,p)*(1-smooth(.54,.638,p)));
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
   mistL.style.opacity=String(fog*.48);mistR.style.opacity=String(fog*.44);
   const spread=smooth(.6,1,p);
   mistL.style.transform=`translate(${-spread*48}%,${-spread*15}%) scale(${1+spread*.15})`;
   mistR.style.transform=`translate(${spread*48}%,${spread*12}%) scaleX(-1)`;
   drawPassage();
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

