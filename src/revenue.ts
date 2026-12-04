export const defaults={customers:180,plaqueRate:35,plaquePrice:80,subRate:22,subPrice:42,flowers:75,flowerValue:60,flowerRate:22,care:35,careValue:85,careRate:25,partners:8,partnerValue:150,plaqueMargin:55,subMargin:85,marketMargin:78,partnerMargin:80}
export type Inputs=typeof defaults
export const inputGroups:{title:string;inputs:[keyof Inputs,string,number][]}[]=[
 {title:'Memorial customers',inputs:[['customers','Monthly memorial customers',1000000],['plaqueRate','Plaque conversion (%)',100],['plaquePrice','Average plaque price ($)',10000],['subRate','Subscription conversion (%)',100],['subPrice','Average annual subscription ($)',10000]]},
 {title:'Flowers & gravesite care',inputs:[['flowers','Monthly flower orders',1000000],['flowerValue','Average flower transaction ($)',10000],['flowerRate','Flower commission (%)',100],['care','Monthly care orders',1000000],['careValue','Average care transaction ($)',10000],['careRate','Care commission (%)',100]]},
 {title:'Partners & margins',inputs:[['partners','Number of B2B partners',100000],['partnerValue','Monthly revenue per partner ($)',100000],['plaqueMargin','Plaque gross margin (%)',100],['subMargin','Subscription gross margin (%)',100],['marketMargin','Marketplace gross margin (%)',100],['partnerMargin','B2B gross margin (%)',100]]}
]
export function calculate(i:Inputs){
 const product=i.customers*i.plaqueRate/100*i.plaquePrice
 const annualNew=i.customers*i.subRate/100*i.subPrice
 const flower=i.flowers*i.flowerValue*i.flowerRate/100
 const care=i.care*i.careValue*i.careRate/100
 const market=flower+care
 const b2b=i.partners*i.partnerValue
 const subMonth12=annualNew
 const monthly=product+subMonth12+market+b2b
 const annualized=monthly*12
 const recurring=(subMonth12+b2b)*12
 const firstYear=12*(product+market+b2b)+6.5*annualNew
 const gross=(product*i.plaqueMargin+subMonth12*i.subMargin+market*i.marketMargin+b2b*i.partnerMargin)*12/100
 return {product,annualNew,subMonth12,flower,care,market,b2b,monthly,annualized,recurring,firstYear,gross}
}
export const scenarios:Record<string,Inputs>={
 Conservative:{...defaults,customers:70,plaqueRate:25,subRate:15,flowers:25,care:12,partners:3},
 Base:defaults,
 Expansion:{...defaults,customers:420,plaqueRate:43,subRate:29,flowers:200,care:110,partners:18,partnerValue:175}
}
