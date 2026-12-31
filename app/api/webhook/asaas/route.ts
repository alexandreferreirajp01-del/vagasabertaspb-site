import {NextResponse} from "next/server";
export async function POST(req:Request){const b=await req.json().catch(()=>({}));console.log("Asaas webhook",b.event,b.payment?.id,b.payment?.status);return NextResponse.json({ok:true});}
