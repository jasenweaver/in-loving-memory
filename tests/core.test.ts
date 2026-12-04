import {expect,it} from 'vitest'
import {catalog,findMemorials,memorials} from '../src/data'
import {calculate,defaults} from '../src/revenue'
import {totals} from '../src/state'

it('searches fictional profiles and combines filters',()=>{
 expect(memorials).toHaveLength(25)
 expect(findMemorials(memorials,{q:'whitaker',birth:'1948',city:'New Braunfels',veteran:'yes'}).map(m=>m.id)).toEqual(['samuel-whitaker'])
 expect(findMemorials(memorials,{state:'tx',veteran:'no'}).every(m=>!m.veteran&&m.state==='TX')).toBe(true)
 expect(findMemorials(memorials,{q:'no such name'})).toEqual([])
})
it('computes shipping and discount with integer cents',()=>{
 const product=catalog.plaques[0]
 const lines=[{key:'1',product,kind:'plaques' as const,quantity:2,details:{}}]
 expect(totals(lines,' memory10 ')).toEqual({subtotal:7998,shipping:695,discount:800,total:7893})
 expect(totals([],'MEMORY10').total).toBe(0)
})
it('distinguishes first-year recognition and month-12 run rate',()=>{
 const r=calculate({...defaults,customers:100,plaqueRate:20,plaquePrice:50,subRate:10,subPrice:60,flowers:20,flowerRate:25,flowerValue:40,care:0,partners:2,partnerValue:100})
 expect(r.product).toBe(1000)
 expect(r.market).toBe(200)
 expect(r.monthly).toBe(2000)
 expect(r.annualized).toBe(24000)
 expect(r.firstYear).toBe(20700)
 expect(r.recurring).toBe(9600)
 expect(r.gross).toBe(16512)
})
