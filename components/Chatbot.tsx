"use client";
import {useState} from "react"; import Link from "next/link"; import {JOBS,isOpen} from "@/lib/jobs"; import {POSTS} from "@/lib/blog";
type M={from:string;text:string;links?:[string,string][]};
const norm=(s:string)=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
export default function Chatbot(){const[open,setOpen]=useState(false);const[q,setQ]=useState("");const[msgs,setMsgs]=useState<M[]>([{from:"bot",text:"Olá! Pergunte por uma vaga, concurso, curso ou dica. Ex.: tem vaga de camareira?"}]);
const ask=()=>{const t=q.trim();if(!t)return;const n=norm(t);const terms=n.split(/\W+/).filter(x=>x.length>2&&!["tem","vaga","vagas","para","como","onde","quero","emprego"].includes(x));
let links:[string,string][]=[];let text="";
const jobs=JOBS.filter(j=>isOpen(j)&&terms.some(x=>norm(`${j.title} ${j.company} ${j.city} ${j.role} ${j.description}`).includes(x))).slice(0,5);
const posts=POSTS.filter(p=>terms.some(x=>norm(`${p.title} ${p.excerpt}`).includes(x))).slice(0,3);
if(/instagram|seguidor/.test(n)){text="Nosso Instagram é @vagasabertaspb, com vagas todos os dias.";links=[["Abrir Instagram","https://www.instagram.com/vagasabertaspb"],["Links oficiais","/links"]]}
else if(/anunci|empresa|divulg|parceria|preco|valor/.test(n)){text="Para anunciar, escolha o pacote na página de parcerias: 1 dia R$ 50, 3 dias R$ 60, 7 dias R$ 80, 15 dias R$ 140 e 30 dias R$ 180.";links=[["Anunciar vaga","/anuncie"]]}
else if(/forum|comunidade/.test(n)){text="No fórum você lê sem conta e posta entrando com Google.";links=[["Abrir fórum","/forum"]]}
else if(/curriculo/.test(n)&&/fazer|profissional|comprar|valor/.test(n)){text="Fazemos currículo profissional por R$ 9,90 pelo WhatsApp oficial.";links=[["Pedir currículo","https://wa.me/5583998563368"],["Dicas de currículo","/dicas"]]}
else if(jobs.length){text=`Encontrei ${jobs.length} oportunidade(s) aberta(s) no site:`;links=jobs.map(j=>[`${j.title} — ${j.company} (${j.city}/${j.state})`,`/vagas/${j.slug}`])}
else if(posts.length){text="Encontrei estas dicas no site:";links=posts.map(p=>[p.title,`/blog/${p.slug}`])}
else{text="Não encontrei isso aberto no site agora. Não vou inventar vaga. Veja as vagas e notícias atualizadas ou pergunte outra função.";links=[["Ver vagas","/vagas"],["Concursos e cursos","/noticias"],["Dicas","/dicas"]]}
setMsgs(m=>[...m,{from:"user",text:t},{from:"bot",text,links}]);setQ("");};
return <div className="chatbot"><button className="chat-fab" aria-label="Abrir assistente de vagas" onClick={()=>setOpen(!open)}>{open?"×":"💬"}</button>{open&&<section className="chat-panel" aria-label="Assistente Vagas Abertas PB"><header><strong>Assistente Vagas PB</strong><button onClick={()=>setOpen(false)} aria-label="Fechar">×</button></header><div className="chat-msgs">{msgs.map((m,i)=><div key={i} className={`chat-msg ${m.from}`}><p>{m.text}</p>{m.links?.map(([label,href])=>href.startsWith("/")?<Link key={href+label} href={href} onClick={()=>setOpen(false)}>{label}</Link>:<a key={href+label} href={href} target="_blank" rel="noreferrer">{label}</a>)}</div>)}</div><div className="chat-form"><input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==="Enter"&&ask()} placeholder="Ex.: tem vaga de camareira?" aria-label="Pergunte ao assistente"/><button onClick={ask}>Enviar</button></div></section>}</div>}
