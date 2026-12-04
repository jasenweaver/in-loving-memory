import {createContext,useContext,useState,type ReactNode} from 'react'
import {memorials,type Memorial,type Kind,type Product} from './data'

export type Line = {key:string;product:Product;kind:Kind;quantity:number;details:Record<string,string>}
export type Order = {number:string;lines:Line[];total:number;date:string}
export const today = ()=>new Date().toLocaleDateString('en-CA')
function readStored<T>(key:string,initial:T):T{
  try { const raw=localStorage.getItem(key); return raw?JSON.parse(raw):initial } catch { return initial }
}
export function useStored<T>(key:string,initial:T) {
  const storageKey='ilm.v1.'+key
  const [value,setValue]=useState<T>(()=>readStored(storageKey,initial))
  function update(next:T) {
    try { localStorage.setItem(storageKey,JSON.stringify(next)); setValue(next); return true } catch { return false }
  }
  return [value,update] as const
}
function useDemoState(){
  const [local,setLocal]=useStored<Memorial[]>('memorials',[])
  const [commerce,setCommerce]=useStored('commerce',{cart:readStored<Line[]>('ilm.v1.cart',[]),orders:readStored<Order[]>('ilm.v1.orders',[])})
  const {cart,orders}=commerce
  const setCart=(next:Line[])=>setCommerce({...commerce,cart:next})
  const [saved,setSaved]=useStored<string[]>('saved',[])
  const [tributes,setTributes]=useStored<Record<string,string[]>>('tributes',{})
  const [candles,setCandles]=useStored<string[]>('candles',[])
  const [toast,setToast]=useState('')
  function add(product:Product,kind:Kind,quantity=1,details:Record<string,string>={}){
    const key=JSON.stringify([product.id,details])
    const existing=cart.find(line=>line.key===key)
    const next=existing?cart.map(line=>line.key===key?{...line,quantity:Math.min(99,line.quantity+quantity)}:line):[...cart,{key,product,kind,quantity,details}]
    const ok=setCart(next)
    setToast(ok?product.name+' added to cart.':'This browser could not save the cart.')
    return ok
  }
  function placeOrder(total:number){
    const order={number:'ILM-DEMO-'+crypto.randomUUID().slice(0,8).toUpperCase(),lines:cart,total,date:today()}
    if(!cart.length||!setCommerce({orders:[order,...orders],cart:[]})) return undefined
    return order
  }
  return {records:[...memorials,...local],local,setLocal,cart,setCart,orders,placeOrder,saved,setSaved,tributes,setTributes,candles,setCandles,add,toast,setToast}
}
const Context=createContext<ReturnType<typeof useDemoState>|null>(null)
export function DemoProvider({children}:{children:ReactNode}){
  return <Context.Provider value={useDemoState()}>{children}</Context.Provider>
}
export function useDemo(){
  const state=useContext(Context)
  if(!state) throw Error('DemoProvider is required')
  return state
}
export function totals(lines:Line[],promo:string){
  const subtotal=lines.reduce((sum,line)=>sum+line.product.cents*line.quantity,0)
  const shipping=lines.some(line=>line.kind==='plaques')?695:0
  const discount=promo.trim().toUpperCase()==='MEMORY10'?Math.round(subtotal*.1):0
  return {subtotal,shipping,discount,total:subtotal+shipping-discount}
}
