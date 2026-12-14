import {NextResponse} from 'next/server';
import {sameOrigin,visitorIP,rateLimit} from '@/lib/analytics';
import {validateEnquiry,deliverEnquiry} from '@/lib/contact.mjs';
export const runtime='nodejs';
const headers={'Cache-Control':'no-store'};
export async function POST(req){
 if(!sameOrigin(req))return NextResponse.json({error:'Invalid origin.'},{status:403,headers});
 if(!rateLimit('contact:'+(visitorIP(req)||'unknown'),5,600000))return NextResponse.json({error:'Please wait a few minutes or contact me directly by email.'},{status:429,headers});
 let data;try{const raw=await req.text();if(raw.length>10000)throw new Error('Your message is too long.');data=validateEnquiry(JSON.parse(raw));}catch(e){return NextResponse.json({error:e instanceof SyntaxError?'Please check your message.':e.message},{status:400,headers});}
 const result=await deliverEnquiry(data);return NextResponse.json(result,{status:result.status,headers});
}
