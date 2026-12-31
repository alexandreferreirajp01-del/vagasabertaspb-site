"use client"; import {useEffect,useState} from "react"; import {PLANS,HORARIOS} from "@/lib/plans";
const NOMES=["Empresa de João Pessoa","Restaurante em Manaíra","Clínica em Tambaú","Loja no Centro","Padaria nos Bancários"];
export default function CheckoutForm(){
 const [dias,setDias]=useState(7); const [msg,setMsg]=useState(""); const [loading,setLoading]=useState(false);
 const [desconto,setDesconto]=useState(0); const [oferta,setOferta]=useState(0); const [toast,setToast]=useState("");
 const [seg,setSeg]=useState(15*60);
 const plan=PLANS.find(p=>p.dias===dias)!; const preco=Math.round(plan.preco*(100-desconto))/100;
 const prox=PLANS[PLANS.findIndex(p=>p.dias===dias)+1];
 useEffect(()=>{const t=setInterval(()=>setSeg(s=>s>0?s-1:15*60),1000);return()=>clearInterval(t)},[]);
 useEffect(()=>{let i=0;const t=setInterval(()=>{setToast(`✅ ${NOMES[i%NOMES.length]} acabou de fechar um pacote`);i++;setTimeout(()=>setToast(""),4500)},18000);return()=>clearInterval(t)},[]);
 useEffect(()=>{const sair=(e:MouseEvent)=>{if(e.clientY<10)setOferta(o=>o<2?o+1:o)};document.addEventListener("mouseleave",sair);return()=>document.removeEventListener("mouseleave",sair)},[]);
 async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setLoading(true);setMsg("");
  const f=new FormData(e.currentTarget); const body={dias,desconto,nome:f.get("nome"),empresa:f.get("empresa"),cpfCnpj:f.get("cpfCnpj"),email:f.get("email"),whatsapp:f.get("whatsapp"),whatsapp_curriculos:f.get("whatsapp_curriculos"),data_inicio:f.get("data_inicio"),horario:f.get("horario"),descricao_vaga:f.get("descricao_vaga"),arte_nome:(f.get("arte") as File)?.name||""};
  const r=await fetch("/api/checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)}); const d=await r.json(); setLoading(false);
  if(d.init_point) location.href=d.init_point; else setMsg(d.error||"Não foi possível iniciar o pagamento.");
 }
 const mm=String(Math.floor(seg/60)).padStart(2,"0"), ss=String(seg%60).padStart(2,"0");
 return <form className="checkout" onSubmit={submit}>
  <div className="urgencia">🔥 Restam <strong>3 vagas</strong> na programação de hoje · preço garantido por <strong>{mm}:{ss}</strong></div>
  <h2>Escolha o pacote</h2>
  <div className="plan-grid">{PLANS.map(p=><button type="button" key={p.dias} className={dias===p.dias?"plan active":"plan"} onClick={()=>setDias(p.dias)}>{p.dias===7&&<em>Mais escolhido</em>}<strong>{p.dias} dia{p.dias>1?"s":""}</strong><span>R$ {p.preco}</span><small>R$ {(p.preco/p.dias).toFixed(2).replace(".",",")}/dia</small></button>)}</div>
  {prox&&<div className="upsell">🚀 Por só <strong>+R$ {prox.preco-plan.preco}</strong> você divulga por <strong>{prox.dias} dias</strong>. <button type="button" onClick={()=>setDias(prox.dias)}>Quero {prox.dias} dias</button></div>}
  <h2>Seus dados</h2>
  <div className="form-grid">
   <input name="nome" required placeholder="Seu nome"/><input name="empresa" required placeholder="Empresa"/><input name="cpfCnpj" required inputMode="numeric" placeholder="CPF ou CNPJ"/>
   <input name="email" type="email" required placeholder="E-mail"/><input name="whatsapp" required placeholder="Seu WhatsApp"/>
   <input name="whatsapp_curriculos" required placeholder="WhatsApp p/ currículos"/>
   <label>Início<input name="data_inicio" type="date" required/></label>
   <label>Horário<select name="horario" required>{HORARIOS.map(h=><option key={h}>{h}</option>)}</select></label>
   <label>Arte da vaga<input name="arte" type="file" accept="image/*"/></label>
  </div>
  <textarea name="descricao_vaga" required rows={3} placeholder="Cargo, cidade e como se candidatar"/>
  <p className="center">📣 Instagram, Facebook, Threads, X, LinkedIn, Pinterest, site, canal e grupos.</p>
  {desconto>0&&<p className="desconto">🎉 {desconto}% OFF aplicado: de R$ {plan.preco} por <strong>R$ {preco.toFixed(2).replace(".",",")}</strong></p>}
  {msg&&<p className="error">{msg}</p>}
  <button className="btn green big" disabled={loading}>{loading?"Abrindo pagamento...":`Pagar agora — R$ ${preco.toFixed(2).replace(".",",")} no Pix, cartão ou boleto`}</button>
  <p className="center"><small>🔒 Pagamento seguro via Asaas</small></p>
  {toast&&<div className="toast">{toast}</div>}
  {oferta>0&&desconto<(oferta===1?10:15)&&<div className="modal"><div className="modal-box">
    <h3>Espera! {oferta===1?"10% OFF para fechar agora 🎁":"Última chance: 15% OFF 🎁"}</h3>
    <p>Garanta sua vaga na programação de hoje com desconto exclusivo.</p>
    <button type="button" className="btn green big" onClick={()=>setDesconto(oferta===1?10:15)}>Quero {oferta===1?10:15}% de desconto</button>
    <button type="button" className="linkbtn" onClick={()=>setOferta(oferta===1?2:3)}>Não, obrigado</button>
  </div></div>}
 </form>
}
