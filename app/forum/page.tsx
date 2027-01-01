"use client";
import { useEffect,useState } from "react";
const URLB=process.env.NEXT_PUBLIC_SUPABASE_URL||""; const KEY=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY||"";
// Mostra só nome e sobrenome; nunca expõe e-mail.
function nomeSobrenome(nome?:string|null){
 const partes=(nome||"").trim().split(/\s+/).filter(Boolean);
 if(!partes.length)return "Usuário";
 if(partes.length===1)return partes[0];
 return `${partes[0]} ${partes[partes.length-1]}`;
}
function nomeDoUsuario(user:any){
 const meta=user?.user_metadata||{};
 return nomeSobrenome(meta.full_name||meta.name||"Usuário");
}
function autorVisivel(autor?:string|null){
 // Posts antigos gravados com e-mail: ocultar e mostrar nome genérico.
 if(!autor||autor.includes("@"))return "Membro da comunidade";
 return nomeSobrenome(autor);
}
export default function Forum(){
 const [user,setUser]=useState<any>(null); const [posts,setPosts]=useState<any[]>([]); const [texto,setTexto]=useState("");
 useEffect(()=>{const h=new URLSearchParams(location.hash.slice(1)); const t=h.get("access_token"); if(t)localStorage.setItem("sb_token",t);
  const tok=localStorage.getItem("sb_token"); if(tok)fetch(`${URLB}/auth/v1/user`,{headers:{apikey:KEY,Authorization:`Bearer ${tok}`}}).then(r=>r.json()).then(setUser).catch(()=>{});
  fetch(`${URLB}/rest/v1/forum_posts?select=*&order=criado_em.desc`,{headers:{apikey:KEY,Authorization:`Bearer ${KEY}`}}).then(r=>r.json()).then(d=>Array.isArray(d)&&setPosts(d)).catch(()=>{});
 },[]);
 const login=()=>{location.href=`${URLB}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(location.origin+"/forum")}`};
 const postar=async()=>{const tok=localStorage.getItem("sb_token"); if(!tok||!texto.trim())return;
  await fetch(`${URLB}/rest/v1/forum_posts`,{method:"POST",headers:{apikey:KEY,Authorization:`Bearer ${tok}`,"Content-Type":"application/json"},body:JSON.stringify({autor:nomeDoUsuario(user),texto})}); location.reload();};
 return <section><h1>Fórum Vagas Abertas PB</h1><p>Comunidade para dúvidas, dicas e oportunidades. Leia sem conta; para postar, entre com Google.</p>
 {!user?<button className="btn" onClick={login}>Entrar com Google</button>:<><p>Logado como {nomeDoUsuario(user)}</p><textarea value={texto} onChange={e=>setTexto(e.target.value)} placeholder="Escreva sua mensagem" style={{width:"100%",minHeight:100}}/><button className="btn" onClick={postar}>Publicar</button></>}
 <div>{posts.map(p=><article key={p.id} className="job-card"><strong>{autorVisivel(p.autor)}</strong><p>{p.texto}</p></article>)}</div></section>
}
