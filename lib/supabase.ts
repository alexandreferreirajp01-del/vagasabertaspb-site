export const SUPABASE_URL=process.env.NEXT_PUBLIC_SUPABASE_URL||"";
export const SUPABASE_ANON=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY||"";
export async function supabaseInsert(table:string,data:unknown){
 if(!SUPABASE_URL||!SUPABASE_ANON) return {ok:false,error:"Supabase não configurado"};
 const r=await fetch(`${SUPABASE_URL}/rest/v1/${table}`,{method:"POST",headers:{apikey:SUPABASE_ANON,Authorization:`Bearer ${SUPABASE_ANON}`,"Content-Type":"application/json",Prefer:"return=representation"},body:JSON.stringify(data)});
 return {ok:r.ok,data:await r.json().catch(()=>null)};
}
