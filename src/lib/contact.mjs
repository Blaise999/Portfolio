export function validateEnquiry(input){
 if(!input||typeof input!=='object'||Array.isArray(input))throw new Error('Please check your message.');
 if(input.website)throw new Error('Unable to send this request.');
 const limits={name:120,email:200,type:120,budget:100,timeline:100,brief:5000};const data={};
 for(const [k,max] of Object.entries(limits)){if(input[k]!=null&&typeof input[k]!=='string')throw new Error('Please check your message.');data[k]=(input[k]||'').trim();if(data[k].length>max)throw new Error('Please shorten the '+k+' field.');}
 if(data.name.length<2||/[\r\n]/.test(data.name))throw new Error('Please enter your name.');
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))throw new Error('Please enter a valid email address.');
 if(data.brief.length<10)throw new Error('Please add a little more detail about your enquiry.');
 data.features=Array.isArray(input.features)?input.features.filter(x=>typeof x==='string'&&x.length<=80).slice(0,12):[];
 data.references=Array.isArray(input.references)?input.references.filter(x=>typeof x==='string'&&x.length<=120).slice(0,14):[];
 return data;
}
export async function deliverEnquiry(data,env=process.env,transport=fetch){
 if(!env.RESEND_API_KEY||!env.CONTACT_FROM_EMAIL) return {status:503,error:'Email is not available right now. Please use WhatsApp or open this message in your email app.'};
 const text=`Name: ${data.name}\nReply email: ${data.email}\nType: ${data.type||'Project enquiry'}\nBudget: ${data.budget||'To discuss'}\nTimeline: ${data.timeline||'Flexible'}\nFeatures: ${data.features.join(', ')}\nReferences: ${data.references.join(', ')}\n\n${data.brief}`;
 try{const r=await transport('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${env.RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:env.CONTACT_FROM_EMAIL,to:[env.CONTACT_TO_EMAIL||'blaiseidoko@gmail.com'],reply_to:data.email,subject:'Portfolio enquiry: '+(data.type||'New project').replace(/[\r\n]/g,' '),text}),signal:AbortSignal.timeout(10000)});if(!r.ok)throw new Error('Provider rejected request');const result=await r.json();if(!result.id)throw new Error('No provider receipt');return {status:200,ok:true};}catch{return {status:502,error:'The email service could not accept your message. Your draft is still here. Please try WhatsApp or your email app.'};}
}
