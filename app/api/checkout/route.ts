import {NextResponse} from "next/server"; import {PLANS} from "@/lib/plans";
export async function POST(req:Request){
 const body=await req.json(); const plan=PLANS.find(p=>p.dias===Number(body.dias));
 if(!plan) return NextResponse.json({error:"Plano inválido"},{status:400});
 const token=process.env.MERCADOPAGO_ACCESS_TOKEN;
 if(!token) return NextResponse.json({error:"Pagamento ainda não configurado. Fale no WhatsApp (83) 99856-3368.",plano:plan},{status:503});
 const r=await fetch("https://api.mercadopago.com/checkout/preferences",{method:"POST",headers:{Authorization:`Bearer ${token}`,"Content-Type":"application/json"},body:JSON.stringify({items:[{title:`Divulgação Vagas Abertas PB - ${plan.dias} dia(s)`,quantity:1,currency_id:"BRL",unit_price:plan.preco}],payer:{name:body.nome,email:body.email},back_urls:{success:"https://www.vagasabertaspb.com.br/parceria/sucesso",failure:"https://www.vagasabertaspb.com.br/anuncie",pending:"https://www.vagasabertaspb.com.br/parceria/sucesso"},auto_return:"approved",notification_url:"https://www.vagasabertaspb.com.br/api/webhook/mercadopago",metadata:body})});
 const data=await r.json(); return NextResponse.json({init_point:data.init_point,id:data.id});
}
