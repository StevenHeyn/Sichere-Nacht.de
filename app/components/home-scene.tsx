'use client';
import {useEffect,useRef,useState,type CSSProperties} from 'react';
const step=(i:number)=>({'--i':i}) as CSSProperties;
const windows=[[128,172,38,56,0],[210,172,38,56,3],[128,262,38,56,1],[210,262,38,56,4],[304,206,56,48,2],[374,206,56,48,5],[304,290,126,76,6]];
const sensors=[[212,352,16,4.5],[166,262,14,4],[430,290,14,4]];
const events:[string,string][]=[['22:38','Terrassentür geschlossen'],['22:41','Nachtmodus aktiviert'],['','Keine weiteren Ereignisse'],['06:45','Nachtmodus beendet']];
/** The CSS animation runs once on load. If the scene starts off-screen, it is held back until it scrolls into view. */
export default function HomeScene(){
 const ref=useRef<HTMLDivElement>(null);
 const [waiting,setWaiting]=useState(false);
 useEffect(()=>{
  const el=ref.current;
  if(!el||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const box=el.getBoundingClientRect();
  if(box.top+box.height*.45<innerHeight)return;
  setWaiting(true);
  const io=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){setWaiting(false);io.disconnect()}},{threshold:.45});
  io.observe(el);
  return()=>io.disconnect();
 },[]);
 return <div ref={ref} className={'homeScene'+(waiting?' isWaiting':'')}>
  <svg viewBox="0 0 560 440" role="img" aria-label="Stadthaus bei Nacht: Die Lichter in den Fenstern gehen aus, an Haustür und Fenstern leuchten kleine Melder.">
   <circle cx="470" cy="70" r="26" fill="#2A3E61"/><circle cx="481" cy="62" r="24" fill="#14213A"/>
   <path d="M0 404h560v36H0z" fill="#101B30"/>
   <path d="M96 404V150l92-78 92 78v254z" fill="#1D2E4C" stroke="#33476B" strokeWidth="2"/>
   <path d="M280 404V176h170v228z" fill="#192A46" stroke="#33476B" strokeWidth="2"/>
   <path d="M268 160 188 92l-80 68" fill="none" stroke="#33476B" strokeWidth="2"/>
   {windows.map(([x,y,width,height,i])=><g key={i}><rect x={x} y={y} width={width} height={height} rx="2" className="homePane"/><rect x={x} y={y} width={width} height={height} rx="2" className="homeLit" style={step(i)}/></g>)}
   <path d="M318 290v76M346 290v76M374 290v76M402 290v76" stroke="#14213A" strokeWidth="3"/>
   <path d="M166 404v-62a22 22 0 0 1 44 0v62z" fill="#14213A" stroke="#33476B" strokeWidth="2"/>
   {sensors.map(([cx,cy,halo,dot])=><g key={cx}><circle cx={cx} cy={cy} r={halo} className="homeHalo"/><circle cx={cx} cy={cy} r={dot} className="homeSensor"/></g>)}
  </svg>
  <div className="homeLog">
   <p className="homeLogTitle">Ereignisse letzte Nacht</p>
   <ol>{events.map(([time,label],i)=><li key={label} className="homeLogLine" style={step(i)}>{time?<time>{time}</time>:<span aria-hidden="true">–</span>}<span className={time?undefined:'isQuiet'}>{label}</span></li>)}</ol>
   <p className="homeLogNote">Beispielhafter Verlauf, wie ihn die Ajax-App anzeigt.</p>
  </div>
 </div>;
}
