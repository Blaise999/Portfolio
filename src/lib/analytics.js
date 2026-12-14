import { createHmac, timingSafeEqual } from 'node:crypto';
import { isIP } from 'node:net';
import { promises as fs } from 'node:fs';
import path from 'node:path';
export const COOKIE='blaise_admin';
export const configured=()=>Boolean(process.env.ANALYTICS_ADMIN_PASSWORD?.length>=16&&process.env.ANALYTICS_SESSION_SECRET?.length>=32);
function sign(value){return createHmac('sha256',process.env.ANALYTICS_SESSION_SECRET||'').update(value).digest('hex');}
export function equal(a,b){const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y);}
export function token(){const expires=String(Date.now()+12*60*60*1000);return `${expires}.${sign(expires)}`;}
export function authorized(req){if(!configured())return false;const [exp,sig]=String(req.cookies.get(COOKIE)?.value||'').split('.');return Boolean(exp&&sig&&/^\d+$/.test(exp)&&Number(exp)>Date.now()&&equal(sign(exp),sig));}
export function sameOrigin(req){const origin=req.headers.get('origin');if(!origin)return req.headers.get('sec-fetch-site')!=='cross-site';try{return new URL(origin).host===req.headers.get('host');}catch{return false;}}
export function visitorIP(req){const trusted=process.env.VERCEL==='1'||process.env.ANALYTICS_TRUST_PROXY==='true';if(!trusted)return null;const candidate=(req.headers.get('x-forwarded-for')||'').split(',')[0].trim();return isIP(candidate)?candidate:null;}
export function locationInfo(req){if(process.env.VERCEL!=='1')return {city:null,country:null};let city=req.headers.get('x-vercel-ip-city');try{city=city?decodeURIComponent(city):null;}catch{city=null;}return {city:city?.slice(0,120)||null,country:req.headers.get('x-vercel-ip-country')?.slice(0,2)||null};}
const attempts=new Map();
export function rateLimit(key,limit,windowMs){const now=Date.now();if(attempts.size>10000){for(const [k,v] of attempts)if(v.until<now)attempts.delete(k);if(attempts.size>10000)return false;}const v=attempts.get(key);if(!v||v.until<now){attempts.set(key,{n:1,until:now+windowMs});return true;}v.n++;return v.n<=limit;}
const db=()=>Boolean(process.env.SUPABASE_URL&&process.env.SUPABASE_SERVICE_ROLE_KEY);
export function storageMode(){return db()?'Supabase':process.env.NODE_ENV!=='production'||process.env.ANALYTICS_LOCAL_MODE==='true'?'Local file':'Not configured';}
async function rest(query,options={}){const response=await fetch(`${process.env.SUPABASE_URL.replace(/\/$/,'')}/rest/v1/portfolio_visits${query}`,{...options,headers:{apikey:process.env.SUPABASE_SERVICE_ROLE_KEY,Authorization:`Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,'Content-Type':'application/json',...options.headers},cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw new Error('Analytics database unavailable. Check the SQL migration and server environment variables.');return response;}
const file=()=>path.join(process.env.ANALYTICS_DATA_DIR||process.cwd(),'.analytics','visits.json');
let queue=Promise.resolve();
async function readLocal(){try{return JSON.parse(await fs.readFile(file(),'utf8'));}catch(e){if(e.code==='ENOENT')return [];throw e;}}
export async function insertVisit(visit){if(db()){await rest('?on_conflict=id',{method:'POST',headers:{Prefer:'resolution=ignore-duplicates,return=minimal'},body:JSON.stringify(visit)});return;}
 if(storageMode()==='Not configured')throw new Error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY, then run database/analytics.sql.');
 const job=queue.catch(()=>{}).then(async()=>{const rows=await readLocal();if(rows.some(v=>v.id===visit.id))return;rows.unshift(visit);await fs.mkdir(path.dirname(file()),{recursive:true});const temp=file()+'.tmp';await fs.writeFile(temp,JSON.stringify(rows.slice(0,20000)),{mode:0o600});await fs.rename(temp,file());});queue=job;await job;
}
export async function getVisits(){if(db()){const response=await rest('?select=*&order=created_at.desc&limit=1000',{headers:{Prefer:'count=exact'}});return {visits:await response.json(),total:Number(response.headers.get('content-range')?.split('/')[1])||0,storage:'Supabase'};}
 if(storageMode()==='Not configured')throw new Error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY, then run database/analytics.sql.');await queue;const rows=await readLocal();return {visits:rows.slice(0,1000),total:rows.length,storage:'Local file'};
}
