export default function BrandLogo({large=false}){
 return <span className={`brand-lockup${large?' brand-large':''}`}><svg className="brand-symbol" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path fill="currentColor" fillRule="evenodd" d="M12 8h21c12 0 19 6 19 15 0 5-3 9-7 11 6 2 9 6 9 12 0 9-8 14-20 14H12V8Zm10 9v13h10c6 0 10-2 10-7s-4-6-10-6H22Zm0 22v12h12c6 0 10-2 10-6s-4-6-10-6H22Z"/><path d="m4 49 7-7v13l-7 7V49Z" fill="#d6734f"/></svg><span className="brand-name">blaise<span className="brand-descriptor">DESIGN & DEVELOPMENT</span></span></span>;
}
