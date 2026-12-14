import './globals.css';
import VisitorTracker from '@/components/VisitorTracker';
import {profile} from '@/data/profile';
export const metadata={
 metadataBase:new URL(profile.site),icons:{icon:'/icon.svg'},
 title:{default:'Blaise Idoko | Full-Stack Developer & Creative Engineer',template:'%s'},
 description:'Blaise Idoko builds websites and web applications with React, Next.js, TypeScript and Node.js. Explore client work, application concepts and opportunities for remote roles or freelance projects.',
 alternates:{canonical:'/'},
 openGraph:{type:'website',locale:'en_NG',siteName:'BlaiseTech',title:'Blaise Idoko | Full-Stack Developer & Creative Engineer',description:'Design, frontend and backend development. Explore the work or discuss a role or project.',url:'/',images:[{url:'/og-card.png',width:1200,height:630,alt:'Blaise Idoko — Full-Stack Developer & Creative Engineer'}]},
 twitter:{card:'summary_large_image',title:'Blaise Idoko | Full-Stack Developer',description:'React, Next.js, TypeScript, Node.js. Based in Nigeria, open to remote work.',images:['/og-card.png']},
 verification:process.env.GOOGLE_SITE_VERIFICATION?{google:process.env.GOOGLE_SITE_VERIFICATION}:undefined
};
export const viewport={width:'device-width',initialScale:1,maximumScale:5,themeColor:'#f1efe7'};
const structured={'@context':'https://schema.org','@graph':[{'@type':'Person','@id':profile.site+'/#person',name:profile.name,alternateName:profile.displayName,url:profile.site,jobTitle:profile.title,email:profile.email,sameAs:[profile.linkedin],knowsAbout:['React','Next.js','TypeScript','Node.js','Web development','Solidity'],homeLocation:{'@type':'Country',name:'Nigeria'}},{'@type':'WebSite','@id':profile.site+'/#website',name:'BlaiseTech',url:profile.site,creator:{'@id':profile.site+'/#person'}}]};
export default function RootLayout({children}){return <html lang="en"><body className="font-body">{children}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured).replace(/</g,'\\u003c')}}/><VisitorTracker/></body></html>}
