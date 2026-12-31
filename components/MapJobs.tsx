"use client";
import { useEffect,useRef } from "react"; import type { Job } from "@/lib/jobs";
export default function MapJobs({jobs}:{jobs:Job[]}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{ if(!ref.current||(ref.current as any)._leaflet_id)return;
  const css=document.createElement("link");css.rel="stylesheet";css.href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";document.head.appendChild(css);
  const s=document.createElement("script");s.src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
  s.onload=()=>{const L=(window as any).L; const map=L.map(ref.current).setView([-7.1195,-34.845],11);
   L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:"© OpenStreetMap"}).addTo(map);
   jobs.filter(j=>j.city!=="Remoto (Brasil)").forEach((j,i)=>{L.marker([j.lat+(i%5)*0.004,j.lng+(i%7)*0.004]).addTo(map).bindPopup(`<b>${j.title}</b><br>${j.company}<br>${j.city}/${j.state}<br><a href="/vagas/${j.slug}">Ver vaga</a>`)});};
  document.head.appendChild(s);
 },[jobs]);
 return <section className="map-wrap"><h2>Mapa das vagas</h2><div ref={ref} style={{height:260,borderRadius:16,overflow:"hidden",zIndex:0}}/><p>Toque num pino para ver a vaga.</p></section>
}
