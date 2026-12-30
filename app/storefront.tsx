'use client';

import Link from 'next/link';
import Image from 'next/image';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { MessageCircle, ShoppingBag, Search, Menu, X, Plus, Minus, ArrowRight, Check, ChevronDown } from 'lucide-react';
import { money, products, whatsappLink, type Product } from '@/lib/products';

type CartLine = { product: Product; quantity: number };
type StoreContextType = { cart: CartLine[]; add: (product: Product, quantity?: number) => void; setQty: (id: string, quantity: number) => void; remove: (id: string) => void; openCart: () => void };
const StoreContext = createContext<StoreContextType | null>(null);
export const useStore = () => { const value = useContext(StoreContext); if (!value) throw new Error('Store context missing'); return value; };

export default function Storefront({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]); const [drawer, setDrawer] = useState(false); const [mobile, setMobile] = useState(false); const [ready, setReady] = useState(false);
  useEffect(() => { try { const saved = localStorage.getItem('kinetic-care-cart'); if (saved) setCart(JSON.parse(saved)); } catch { localStorage.removeItem('kinetic-care-cart'); } setReady(true); }, []);
  useEffect(() => { if (ready) localStorage.setItem('kinetic-care-cart', JSON.stringify(cart)); }, [cart, ready]);
  const api = useMemo<StoreContextType>(() => ({ cart, add: (product, quantity=1) => setCart(current => { const line=current.find(x=>x.product.id===product.id); return line ? current.map(x=>x.product.id===product.id?{...x,quantity:x.quantity+quantity}:x) : [...current,{product,quantity}]; }), setQty:(id,quantity)=>setCart(current=>quantity<1?current.filter(x=>x.product.id!==id):current.map(x=>x.product.id===id?{...x,quantity}:x)), remove:id=>setCart(current=>current.filter(x=>x.product.id!==id)), openCart:()=>setDrawer(true) }),[cart]);
  const count = cart.reduce((sum,line)=>sum+line.quantity,0);
  const orderAll = () => { const lines=cart.map(x=>`• ${x.product.name} — ${money(x.product.price)} × ${x.quantity}\n  ${window.location.origin}/product/${x.product.slug}`).join('\n'); window.open(whatsappLink(`Hello! I would like to place an order:\n${lines}\n\nPlease share the ordering details.`),'_blank','noopener,noreferrer'); };
  return <StoreContext.Provider value={api}>
    <header className="site-header"><div className="header-inner">
      <Link href="/" className="brand" aria-label="Kinetic Care home">KINETIC <span>CARE</span></Link>
      <nav className={mobile?'main-nav is-open':'main-nav'} aria-label="Main navigation"><Link href="/shop" onClick={()=>setMobile(false)}>Shop</Link><Link href="/shop#categories" onClick={()=>setMobile(false)}>Categories</Link><Link href="/about" onClick={()=>setMobile(false)}>About</Link><Link href="/contact" onClick={()=>setMobile(false)}>Contact</Link></nav>
      <div className="header-actions"><Link href="/shop" className="header-search"><Search size={17}/><span>Search products...</span></Link><button className="bag-button" aria-label={`Open order list, ${count} items`} onClick={()=>setDrawer(true)}><ShoppingBag size={21}/>{count>0&&<span className="bag-count">{count}</span>}</button><button className="mobile-toggle" onClick={()=>setMobile(!mobile)} aria-label={mobile?'Close menu':'Open menu'}>{mobile?<X/>:<Menu/>}</button></div>
    </div></header>
    <main>{children}</main>
    <footer className="footer"><div className="footer-inner"><div><Link href="/" className="brand">KINETIC <span>CARE</span></Link><p>Thoughtful equipment for every step of recovery.</p></div><div className="footer-links"><Link href="/shop">Shop all</Link><Link href="/about">Our story</Link><Link href="/contact">Contact</Link></div><a className="footer-whatsapp" href={whatsappLink('Hello! I would like to know more about Kinetic Care products.')} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Chat with us</a></div><div className="footer-bottom">© {new Date().getFullYear()} Kinetic Care <span>Demo catalogue · Product details subject to confirmation</span></div></footer>
    <a className="floating-whatsapp" href={whatsappLink('Hello! I have a question about your physiotherapy and rehabilitation products.')} target="_blank" rel="noreferrer" aria-label="Chat with Kinetic Care on WhatsApp"><MessageCircle size={24}/></a>
    {drawer&&<div className="drawer-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setDrawer(false)}}><aside className="cart-drawer" aria-label="Your order list"><div className="drawer-head"><div><span className="eyebrow">YOUR SELECTION</span><h2>Order list <span className="drawer-count">({count})</span></h2></div><button onClick={()=>setDrawer(false)} className="icon-button" aria-label="Close order list"><X/></button></div>
      {cart.length===0?<div className="cart-empty"><ShoppingBag size={32}/><h3>Your list is empty</h3><p>Add a few products and send your enquiry directly through WhatsApp.</p><Link href="/shop" className="button button-dark" onClick={()=>setDrawer(false)}>Explore products <ArrowRight size={17}/></Link></div>:<><div className="cart-lines">{cart.map(({product,quantity})=><div className="cart-line" key={product.id}><Image src={product.image} alt="" width={78} height={77}/><div className="cart-line-main"><Link href={`/product/${product.slug}`} onClick={()=>setDrawer(false)}>{product.name}</Link><span>{money(product.price)}</span><div className="qty-stepper small"><button onClick={()=>api.setQty(product.id,quantity-1)} aria-label={`Decrease ${product.name} quantity`}><Minus size={13}/></button><span>{quantity}</span><button onClick={()=>api.setQty(product.id,quantity+1)} aria-label={`Increase ${product.name} quantity`}><Plus size={13}/></button></div></div><button className="remove-line" onClick={()=>api.remove(product.id)} aria-label={`Remove ${product.name}`}><X size={15}/></button></div>)}</div><div className="drawer-total"><span>Estimated total</span><strong>{money(cart.reduce((sum,x)=>sum+x.product.price*x.quantity,0))}</strong></div><p className="drawer-note">Final availability and pricing are confirmed on WhatsApp.</p><button className="button button-teal full" onClick={orderAll}><MessageCircle size={18}/> Send order on WhatsApp</button></>}
    </aside></div>}
  </StoreContext.Provider>;
}

export function ProductCard({ product }: { product: Product }) {
  const { add }=useStore(); const [added,setAdded]=useState(false);
  const addItem=()=>{add(product);setAdded(true);setTimeout(()=>setAdded(false),1300);};
  const orderNow=()=>{const productUrl=`${window.location.origin}/product/${product.slug}`;window.open(whatsappLink(`Hello! I am interested in purchasing ${product.name}. Price: ${money(product.price)}. Quantity: 1. Product URL: ${productUrl}. Please share the ordering details.`),'_blank','noopener,noreferrer');};
  return <article className="product-card"><Link href={`/product/${product.slug}`} className="product-image"><Image src={product.image} alt={product.name} fill sizes="(max-width: 760px) 45vw, (max-width: 1100px) 28vw, 22vw"/><span className="demo-tag">Demo product</span></Link><div className="product-info"><Link href={`/product/${product.slug}`} className="product-name">{product.name}</Link><span className="product-category">{product.category}</span><div className="product-bottom"><strong>{money(product.price)}</strong><span className="availability"><i/> {product.availability}</span></div><div className="product-actions"><button className="button button-dark compact" onClick={addItem}>{added?<><Check size={15}/> Added</>:<><Plus size={15}/> Add to list</>}</button><button type="button" className="button button-outline compact" onClick={orderNow}><MessageCircle size={15}/> WhatsApp</button></div></div></article>;
}

export function QuantitySelector({ quantity, setQuantity }: { quantity:number; setQuantity:(value:number)=>void }) { return <div className="qty-stepper"><button onClick={()=>setQuantity(Math.max(1,quantity-1))} aria-label="Decrease quantity"><Minus size={16}/></button><span aria-live="polite">{quantity}</span><button onClick={()=>setQuantity(quantity+1)} aria-label="Increase quantity"><Plus size={16}/></button></div>; }
export function Breadcrumb({ label }: { label:string }) { return <div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>{label}</span></div>; }
