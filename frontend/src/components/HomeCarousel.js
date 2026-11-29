import { useCallback,useEffect,useRef,useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ChevronLeft,ChevronRight } from 'lucide-react';

// Native touch scrolling, scroll snap and explicit controls. No autoplay,
// clones, hidden content or dependencies; all cards retain their original actions.
export function HomeCarousel({children,className='',id,label}){
 const track=useRef(null);
 const reduced=useReducedMotion();
 const [bounds,setBounds]=useState({prev:false,next:false});
 const sync=useCallback(()=>{
  const el=track.current;if(!el)return;
  const prev=el.scrollLeft>3,next=el.scrollLeft+el.clientWidth<el.scrollWidth-3;
  setBounds(old=>old.prev===prev&&old.next===next?old:{prev,next});
 },[]);
 useEffect(()=>{
  const el=track.current;if(!el)return;
  sync();
  const ro=typeof ResizeObserver==='function'?new ResizeObserver(sync):null;
  ro?.observe(el);window.addEventListener('resize',sync);
  return()=>{ro?.disconnect();window.removeEventListener('resize',sync);};
 },[sync,children]);
 const move=direction=>{
  const el=track.current;if(!el)return;
  const gap=parseFloat(getComputedStyle(el).columnGap)||0;
  el.scrollBy({left:direction*(el.clientWidth+gap),behavior:reduced?'instant':'smooth'});
 };
 return <div className={'home-carousel home-carousel-'+id} role="region" aria-label={label} data-testid={'home-carousel-'+id}>
  <div className="home-carousel-controls" hidden={!bounds.prev&&!bounds.next}>
   <span>Explore more</span><button type="button" aria-label={'Previous '+label} disabled={!bounds.prev} onClick={()=>move(-1)}><ChevronLeft size={20}/></button><button type="button" aria-label={'Next '+label} disabled={!bounds.next} onClick={()=>move(1)}><ChevronRight size={20}/></button>
  </div>
  <div ref={track} className={className+' home-carousel-track'} data-testid={'home-carousel-track-'+id} onScroll={sync} data-lenis-prevent>{children}</div>
 </div>;
}
