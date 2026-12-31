import Link from "next/link"; import type { Job } from "@/lib/jobs";
export default function MapJobs({jobs}:{jobs:Job[]}){
 const cities=[...new Map(jobs.map(j=>[j.city,j])).values()].slice(0,6);
 return <section className="map-wrap"><h2>Mapa das vagas</h2>
 <div style={{borderRadius:16,overflow:"hidden",border:"1px solid #e5e7eb"}}>
 <iframe title="Mapa João Pessoa" src="https://www.openstreetmap.org/export/embed.html?bbox=-34.95%2C-7.30%2C-34.75%2C-7.05&layer=mapnik&marker=-7.1195%2C-34.8450" style={{width:"100%",height:220,border:0,display:"block"}} loading="lazy"/></div>
 <p>{cities.map(j=><Link key={j.city} href={`/vagas?cidade=${encodeURIComponent(j.city)}`} style={{marginRight:10}}>📍 {j.city}/{j.state}</Link>)}</p></section>
}
