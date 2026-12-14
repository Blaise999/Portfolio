const groups=[
 ['Frontend','The pages people see and use.',['React','Next.js','TypeScript','JavaScript','Tailwind CSS','Framer Motion']],
 ['Backend & data','Accounts, saved information and the work behind each page.',['Node.js','Express','Supabase','PostgreSQL','MongoDB','JWT']],
 ['Web3','Smart contracts and apps that work with a wallet.',['Solidity','Hardhat','Ethers.js','Web3.js','WalletConnect','IPFS']],
 ['Payments & email','Taking payments and keeping people informed.',['Paystack','Stripe','Resend','REST APIs']],
 ['Automation & deployment','Connecting services and getting the finished site online.',['n8n','Zapier','Git','GitHub','Vercel']]
];
export default function TechStack(){return <section id="stack" className="stack-section section-space"><div className="section-heading"><div><span className="eyebrow">Development</span><h2>Tools I use</h2></div></div><div className="stack-groups">{groups.map(([name,desc,tools],i)=><article key={name}><span className="eyebrow">0{i+1}</span><div><h3>{name}</h3><p>{desc}</p><ul>{tools.map(t=><li key={t}>{t}</li>)}</ul></div></article>)}</div></section>}
