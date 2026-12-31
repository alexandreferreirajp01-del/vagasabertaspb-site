"use client"; import {useState} from "react"; import {PLANS,HORARIOS} from "@/lib/plans";
export default function CheckoutForm(){
 const [dias,setDias]=useState(7); const [msg,setMsg]=useState(""); const [loading,setLoading]=useState(false);
 async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setLoading(true);setMsg("");
  const f=new FormData(e.currentTarget); const body={dias,nome:f.get("nome"),empresa:f.get("empresa"),cpfCnpj:f.get("cpfCnpj"),email:f.get("email"),whatsapp:f.get("whatsapp"),whatsapp_curriculos:f.get("whatsapp_curriculos"),data_inicio:f.get("data_inicio"),horario:f.get("horario"),descricao_vaga:f.get("descricao_vaga"),arte_nome:(f.get("arte") as File)?.name||""};
  const r=await fetch("/api/checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)}); const d=await r.json(); setLoading(false);
  if(d.init_point) location.href=d.init_point; else setMsg(d.error||"Não foi possível iniciar o pagamento.");
 }
 return <form className="checkout" onSubmit={submit}>
  <h2>1. Escolha o pacote</h2><div className="plan-grid">{PLANS.map(p=><button type="button" key={p.dias} className={dias===p.dias?"plan active":"plan"} onClick={()=>setDias(p.dias)}><strong>{p.dias} dia{p.dias>1?"s":""}</strong><span>R$ {p.preco}</span></button>)}</div>
  <h2>2. Seus dados e a vaga</h2>
  <div className="form-grid">
   <input name="nome" required placeholder="Seu nome"/><input name="empresa" required placeholder="Empresa"/><input name="cpfCnpj" required inputMode="numeric" placeholder="CPF ou CNPJ (somente números)"/>
   <input name="email" type="email" required placeholder="E-mail"/><input name="whatsapp" required placeholder="Seu WhatsApp"/>
   <input name="whatsapp_curriculos" required placeholder="WhatsApp para receber currículos"/>
   <label>Data de início<input name="data_inicio" type="date" required/></label>
   <label>Horário da postagem<select name="horario" required>{HORARIOS.map(h=><option key={h}>{h}</option>)}</select></label>
   <label>Arte da vaga (imagem)<input name="arte" type="file" accept="image/*"/></label>
  </div>
  <textarea name="descricao_vaga" required rows={5} placeholder="Descreva a vaga: cargo, cidade, requisitos, salário, benefícios..."/>
  <p className="center">Após o pagamento, sua vaga entra na programação por <strong>{dias} dia(s)</strong>, no horário escolhido, no Instagram, Facebook, Threads, X, LinkedIn, Pinterest, site, canal e grupos.</p>
  {msg&&<p className="error">{msg}</p>}
  <button className="btn green big" disabled={loading}>{loading?"Abrindo pagamento...":`3. Pagar agora — R$ ${PLANS.find(p=>p.dias===dias)?.preco} (Pix, cartão ou boleto)`}</button>
 </form>
}
