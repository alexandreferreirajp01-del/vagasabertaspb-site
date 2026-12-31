"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { SITE } from "@/lib/site";
import { FOTO_ALEXANDRE } from "@/lib/foto";
import { JOBS } from "@/lib/jobs";
const NAV=[["Início","/"],["Vagas","/vagas"],["João Pessoa","/categorias/joao-pessoa"],["Home Office","/categorias/home-office"],["Concursos","/categorias/concursos"],["Cursos","/categorias/cursos"],["Dicas","/blog"],["Anuncie sua vaga","/anuncie"],["Links oficiais","/links"]];
export default function Header(){
 const [menu,setMenu]=useState(false); const [search,setSearch]=useState(false); const [q,setQ]=useState("");
 const results=useMemo(()=>{const t=q.trim().toLowerCase(); if(t.length<2)return[]; return JOBS.filter(j=>(j.title+" "+j.company+" "+j.city+" "+j.role).toLowerCase().includes(t)).slice(0,8)},[q]);
 const today=new Date().toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"America/Sao_Paulo"});
 return <header className="topbar">
  <div className="container">
   <div className="top-row">
    <Link href="/" className="brand-left"><img src={FOTO_ALEXANDRE} alt={`Foto de ${SITE.author}`}/><span><strong>{SITE.name}</strong><small>{SITE.slogan}</small></span></Link>
    <div className="top-actions">
     <button aria-label="Buscar vagas" onClick={()=>{setSearch(!search);setMenu(false)}}>🔍</button>
     <button aria-label="Abrir menu" aria-expanded={menu} onClick={()=>{setMenu(!menu);setSearch(false)}}>☰</button>
    </div>
   </div>
   <p className="date-line">João Pessoa/PB · {today} · {JOBS.length} vagas e oportunidades publicadas</p>
   {search&&<div className="search-box"><input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder="Buscar cargo, empresa, cidade ou função..."/>
    {q.trim().length>=2&&(results.length?results.map(j=><Link key={j.slug} href={`/vagas/${j.slug}`} onClick={()=>setSearch(false)}><strong>{j.title}</strong><span>{j.company} · {j.city}/{j.state}</span></Link>):<p>Nenhuma vaga encontrada. Tente outro termo.</p>)}
   </div>}
   <nav className={`main-nav ${menu?"open":""}`} aria-label="Menu principal">{NAV.map(([l,h])=><Link key={h} href={h} onClick={()=>setMenu(false)}>{l}</Link>)}</nav>
  </div>
 </header>
}
