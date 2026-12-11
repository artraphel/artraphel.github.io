/* Rafael · quiet article map invitation · no canvas or continuous animation. */
(() => {
  'use strict';
  function init() {
    for(const photo of document.querySelectorAll('.rf-map-photo')) {
      // Remove legacy decoration without changing the photograph or map URL.
      photo.querySelectorAll('.rf-map-aura,.rf-map-flow').forEach(node=>node.remove());
      photo.classList.remove('rf-map-live','rf-map-flow-ready');
      const link=photo.querySelector('.rf-map-link');
      if(!link||link.querySelector('.rf-map-unified-copy'))continue;
      const label=photo.querySelector('.rf-map-note strong')?.textContent?.trim()||'查看地點';
      const copy=document.createElement('span');copy.className='rf-map-unified-copy';
      const script=document.createElement('span');script.className='rf-map-script';script.textContent='Google Maps';
      const destination=document.createElement('span');destination.className='rf-map-destination';destination.textContent=label;
      copy.append(script,destination);
      const arrow=link.querySelector('.rf-map-arrow');
      if(arrow)link.replaceChildren(copy,arrow);else link.replaceChildren(copy);
      link.title=label+' · Google Maps';
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
