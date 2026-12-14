const groups=[
 ['Frontend','The pages people see and use.',['React','Next.js','TypeScript','JavaScript','Tailwind CSS','Framer Motion']],
 ['Backend & data','Accounts, saved information and the work behind each page.',['Node.js','Express','Supabase','PostgreSQL','MongoDB','JWT']],
 ['Web3','Smart contracts and apps that work with a wallet.',['Solidity','Hardhat','Ethers.js','Web3.js','WalletConnect','IPFS']],
 ['Payments & email','Taking payments and keeping people informed.',['Paystack','Stripe','Resend','REST APIs']],
 ['Automation & deployment','Connecting services and getting the finished site online.',['n8n','Zapier','Git','GitHub','Vercel']]
];
export default function TechStack(){return <section id="stack" className="stack-section section-space"><div className="section-heading"><div><span className="eyebrow">My tech stack</span><h2>What I <em>work with.</em></h2></div><p>I work on the frontend and the backend.<br/>These are the tools I use across my projects.</p></div><div className="stack-groups">{groups.map(([name,desc,tools],i)=><article key={name}><span className="eyebrow">0{i+1}</span><div><h3>{name}</h3><p>{desc}</p><ul>{tools.map(t=><li key={t}>{t}</li>)}</ul></div></article>)}</div><p className="stack-note">The choice depends on what the site needs to do, who will maintain it and the budget. I’m happy to talk through that before we start.</p></section>}
