import {NextResponse} from "next/server"; import {PLANS} from "@/lib/plans";
export async function POST(req:Request){
 const body=await req.json(); const plan=PLANS.find(p=>p.dias===Number(body.dias));
 if(!plan) return NextResponse.json({error:"Plano inválido"},{status:400});
 const key=(process.env.ASAAS_API_KEY||"").trim();
 if(!key) return NextResponse.json({error:"Pagamento Asaas ainda não configurado. Fale no WhatsApp (83) 99856-3368.",plano:plan},{status:503});
 const base=process.env.ASAAS_ENV==="sandbox"?"https://api-sandbox.asaas.com/v3":"https://api.asaas.com/v3";
 const headers={"Content-Type":"application/json",access_token:key};
 const cust=await fetch(`${base}/customers`,{method:"POST",headers,body:JSON.stringify({name:body.nome,email:body.email,mobilePhone:String(body.whatsapp||"").replace(/\D/g,""),cpfCnpj:String(body.cpfCnpj||"").replace(/\D/g,"")})}).then(r=>r.json());
 const due=new Date(Date.now()+86400000).toISOString().slice(0,10);
 const pay=await fetch(`${base}/payments`,{method:"POST",headers,body:JSON.stringify({customer:cust.id,billingType:"UNDEFINED",value:Math.round(plan.preco*(100-([0,10,15].includes(Number(body.desconto))?Number(body.desconto):0)))/100,dueDate:due,description:`Divulgação Vagas Abertas PB - ${plan.dias} dia(s)`,externalReference:`vagas-${Date.now()}`})}).then(r=>r.json());
 return NextResponse.json({init_point:pay.invoiceUrl,id:pay.id,error:pay.errors?.[0]?.description});
}
