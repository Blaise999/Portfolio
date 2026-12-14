import { projects } from '@/data/projects';
import { NextResponse } from 'next/server';
import { authorized,sameOrigin,visitorIP,locationInfo,rateLimit,insertVisit,getVisits } from '@/lib/analytics';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const headers={'Cache-Control':'no-store, private'};
export async function POST(req){
 if(!sameOrigin(req))return NextResponse.json({error:'Invalid origin.'},{status:403,headers});
 if(req.headers.get('dnt')==='1'||req.headers.get('sec-gpc')==='1')return NextResponse.json({ok:true,excluded:'privacy'},{headers});
 if(authorized(req))return NextResponse.json({ok:true,excluded:'owner'},{headers});
 const ip=visitorIP(req);
 if(!rateLimit('visit:'+(ip||'unknown'),120,60000))return NextResponse.json({error:'Too many requests.'},{status:429,headers});
 let body;try{const raw=await req.text();if(raw.length>4096)throw 0;body=JSON.parse(raw);}catch{return NextResponse.json({error:'Invalid event.'},{status:400,headers});}
 if(!body||typeof body!=='object'||!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(body.id||'')||typeof body.path!=='string'||!/^\/(?:$|engineering$|work\/[a-z0-9-]+$)/.test(body.path))return NextResponse.json({error:'Invalid event.'},{status:400,headers});
 if(body.path.startsWith('/work/')&&!projects.some(p=>body.path==='/work/'+p.id))return NextResponse.json({error:'Unknown page.'},{status:400,headers});
 const kinds=['contact_email','contact_whatsapp','hire_role','start_project','cv_download','live_project','enquiry_accepted'];
 if(body.event&&!kinds.includes(body.event))return NextResponse.json({error:'Unknown event.'},{status:400,headers});
 if(body.project&&!projects.some(p=>p.id===body.project))return NextResponse.json({error:'Unknown project.'},{status:400,headers});
 let referrer=null;try{const u=new URL(body.referrer);if(['http:','https:'].includes(u.protocol))referrer=u.origin;}catch{}
 const ua=(req.headers.get('user-agent')||'').slice(0,500);
 const device=/ipad|tablet/i.test(ua)?'Tablet':/mobile|android|iphone/i.test(ua)?'Mobile':'Desktop';
 const browser=/Edg\//.test(ua)?'Edge':/Firefox\//.test(ua)?'Firefox':/Chrome\//.test(ua)?'Chrome':/Safari\//.test(ua)?'Safari':'Other';
 const visit={id:body.id,created_at:new Date().toISOString(),ip,...locationInfo(req),path:body.path.slice(0,200),referrer,device,browser,user_agent:ua,is_bot:/bot|crawler|spider|headless|lighthouse/i.test(ua)};
 if(body.event){visit.event_kind=body.event;visit.project_id=body.project||null;}
 try{await insertVisit(visit);return NextResponse.json({ok:true},{headers});}catch(e){console.error('Analytics storage failed:',e.message);return NextResponse.json({error:'Analytics storage is unavailable.'},{status:503,headers});}
}
export async function GET(req){if(!authorized(req))return NextResponse.json({error:'Sign in to view analytics.'},{status:401,headers});try{return NextResponse.json(await getVisits(),{headers});}catch(e){return NextResponse.json({error:e.message},{status:503,headers});}}
