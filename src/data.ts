export type Memorial = {
  id: string; name: string; birth: string; death: string; title: string;
  story: string; obituary: string; family: string; interests: string; legacy: string;
  city: string; state: string; cemetery: string; section: string; lot: string; plot: string;
  portrait?: string; gallery?: string[]; veteran?: string; local?: boolean; note?: string;
  initialTribute?: string; packageName?: string; plaqueName?: string;
}
export const asset = (name: string) => import.meta.env.BASE_URL + 'images/' + name
const base = { cemetery:'Willowmere Memorial Garden', city:'New Braunfels', state:'TX', section:'Oak', lot:'14', plot:'B-6' }
export const featured: Memorial[] = [
  {...base,id:'samuel-whitaker',name:'Samuel Whitaker',birth:'1948-05-17',death:'2024-10-08',title:'A steady hand and an open door',portrait:'samuel.webp',
    story:'Sam had a habit of fixing things before anyone could ask. A loose hinge, a stubborn lawnmower, a neighbor’s porch light. After his time in the Air Force, he came home to Texas and taught industrial arts for 31 years. At his Saturday workbench he taught his grandchildren to measure twice, leave a little room for mistakes, and put the tools back where they belonged. There was always a place for someone else at his table.',
    obituary:'Samuel “Sam” Whitaker died on October 8, 2024, at age 76. He spent his retirement making wooden toys for the community toy drive and took special pride in seeing former students bring their own children to his shop. His family gathered in the garden he planted with Evelyn to remember him.',
    family:'Evelyn, his wife of 51 years. Daughters Claire and Nora. Four grandchildren.',interests:'Woodworking, Hill Country drives, peach cobbler, and Saturday baseball.',legacy:'Taught industrial arts for 31 years and helped establish a community tool library.',veteran:'United States Air Force · 1967–1971 · aircraft maintenance',
    initialTribute:'I still have the toolbox we built together. Miss you, Grandpa.'},
  {...base,id:'elena-morales',name:'Elena Morales',birth:'1951-02-20',death:'2024-07-13',title:'Everyone had a seat at her table',portrait:'elena.webp',section:'Rose',lot:'8',plot:'C-2',
    story:'Elena ran the neighborhood’s unofficial kitchen from a blue house with a deep porch. On Sundays she cooked by feel, kept a notebook of recipes for her grandchildren, and sent every visitor home with leftovers. She spent two decades helping children find their first favorite book at the elementary school library.',
    obituary:'Elena Morales died on July 13, 2024, at age 73. Her family marked her birthday the following February by cooking from her handwritten notebook and leaving a place at the table for anyone who needed one.',
    family:'Her children Lucía, Mateo, and Isabel, and six grandchildren.',interests:'Gardening, library story hour, quilting, and family recipes.',legacy:'Started a neighborhood book exchange and volunteered in the elementary school library.'},
  {...base,id:'marcus-bennett',name:'Marcus Bennett',birth:'1958-11-12',death:'2024-06-02',title:'He showed up for his community',portrait:'marcus.webp',section:'Cedar',plot:'D-4',
    story:'Marcus insisted on knowing every player’s name before the first practice. An electrical technician by trade, he coached youth basketball for nearly 25 years and organized carpools so every child could play. He took his coffee black and his postgame conversations seriously.',
    obituary:'Marcus Bennett died on June 2, 2024, at age 65. Former players and neighbors gathered at the community courts he helped repair. His family remembers his steady encouragement and the hours he quietly gave away.',
    family:'His wife Denise and sons Andre and Julian.',interests:'Basketball, jazz records, sunrise walks, and Sunday breakfast.',legacy:'Established an equipment exchange that kept registration costs low for local families.'},
  {...base,id:'maya-park',name:'Maya Park',birth:'1995-04-09',death:'2023-09-22',title:'She found beauty in the details',portrait:'maya.webp',section:'Rose',plot:'A-3',
    story:'Maya photographed empty sidewalks just after rain and made little field guides to the wildflowers she found there. As a graphic designer, she gave neighborhood musicians their first album covers. Her friends still trade postcards every April, the way she used to.',
    obituary:'Maya Park died on September 22, 2023, at age 28. Her friends put together an exhibition of her street photographs and printed copies of her wildflower guide for their favorite trail.',
    family:'Her parents June and Daniel, her brother Henry, and a close circle of friends.',interests:'Film photography, field guides, music posters, and hiking.',legacy:'Designed free posters for community concerts and assembled a local wildflower guide.'},
  {...base,id:'ruth-and-arthur-bell',name:'Ruth & Arthur Bell',birth:'1944-08-05',death:'2024-12-19',title:'A lifetime of choosing each other',portrait:'bells.webp',section:'Oak',plot:'F-2',
    story:'Ruth and Arthur met at a library book sale when they both reached for the same field guide. Over 56 years they took it on hundreds of walks and filled the margins with notes. She remembered the bird calls. He remembered to pack the thermos.',
    obituary:'Ruth Bell (1946–2022) and Arthur Bell (1944–2024) are remembered together in this shared memorial. Their sons restored the winding garden path they built together and read their old hiking notes aloud at a family gathering.',
    family:'Sons Peter and Martin, five grandchildren and two great-grandchildren.',interests:'Birding, libraries, gardening, and weekend walks.',legacy:'Helped organize the annual library book sale where they first met.'},
]
const directory = [
  ['Nora Vance',1947,2021,'Teacher','founded the school’s first poetry club'],
  ['Henry Arden',1939,2020,'Machinist','rebuilt the town hall clock'],
  ['Florence Reed',1949,2022,'Quilter','sewed a quilt for each new neighbor'],
  ['Elliot Greene',1960,2024,'Volunteer firefighter','organized the winter coat drive'],
  ['Isabel Santos',1950,2024,'Bookbinder','restored the library’s original register'],
  ['Walter Lin',1941,2019,'Landscape designer','planted the trees along the river trail'],
  ['Rose Langford',1955,2024,'Pianist','gave free lessons on Saturday afternoons'],
  ['Calvin Brook',1945,2020,'Mechanic','repaired donated bicycles for children'],
  ['Joan Merritt',1957,2023,'Nurse','helped open a neighborhood clinic'],
  ['Oscar Reyes',1952,2022,'Baker','shared his sourdough starter for decades'],
  ['Amara Flynn',1987,2021,'Ceramic artist','built the studio’s scholarship program'],
  ['Isaac Mercer',1937,2018,'Railway worker','kept handwritten histories of local trains'],
  ['Daphne Cole',1959,2023,'Naturalist','led spring bird counts by the creek'],
  ['Luca Byrne',1990,2024,'Musician','organized accessible open-mic nights'],
  ['Cecilia Shaw',1943,2020,'Archivist','saved the community’s oldest photographs'],
  ['Nathan Ortiz',1953,2022,'Coach','started a summer baseball camp'],
  ['Mae Sullivan',1948,2021,'Florist','taught neighbors how to start cutting gardens'],
  ['Victor Lane',1942,2019,'Postal worker','delivered books to homebound neighbors'],
  ['Lena Young',1967,2024,'Architect','designed the community garden pavilion'],
  ['George Amber',1940,2018,'Electrician','kept the lights on at the youth theater'],
] as const
const towns = [['Briarfen Remembrance Park','Fredericksburg','TX'],['Pineglass Memorial Garden','Woodbridge','VA'],['Meadowlark Remembrance Garden','Huntsville','AL'],['Brookwillow Memorial Park','Somerville','MA']]
export const memorials: Memorial[] = [...featured,...directory.map(([name,b,d,work,legacy],i)=>{
  const [cemetery,city,state] = towns[i%towns.length]
  return {id:name.toLowerCase().replaceAll(' ','-'),name,birth:b+'-04-12',death:d+'-09-19',title:work+' and neighbor',
    story:name+' believed in showing up for the people nearby and '+legacy+'. In later years, friends could usually find '+name.split(' ')[0]+' on the porch with a cup of coffee, ready to hear whatever story they brought along.',
    obituary:name+' is remembered by family and neighbors in '+city+' for a lifetime of small acts of kindness and a lasting contribution to the community.',
    family:'Remembered by extended family and friends.',interests:'Neighborhood gatherings and long conversations over coffee.',legacy:legacy.charAt(0).toUpperCase()+legacy.slice(1)+'.',
    portrait:'directory-'+String(i+1).padStart(2,'0')+'.webp',city,state,cemetery,section:'Maple',lot:String(i+2),plot:'A-'+(i+1),...(i%5===1?{veteran:'United States Armed Forces · fictional service record'}:{})}
})]
export type Kind = 'plaques'|'flowers'|'care'|'plans'
export type Product = {id:string; name:string; cents:number; category:string; description:string; image?:string; cadence?:string; features?:string[]}
const item = (id:string,name:string,cents:number,category:string,description:string,image?:string):Product=>({id,name,cents,category,description,image})
export const catalog: Record<Kind,Product[]> = {
 plaques:[
 item('steel','Classic stainless steel QR plaque',3999,'Steel','A clean, understated marker with room for a name, dates and a scannable memorial code.','steel.webp'),
 item('bronze','Premium engraved bronze plaque',7999,'Bronze','A warm bronze finish and engraved border inspired by traditional memorial hardware.','plaque.webp'),
 item('granite','Granite memorial marker',12999,'Stone','A compact granite design with a dedicated panel for the memorial QR code.','granite.webp'),
 item('deluxe','Deluxe personalized memorial plaque',14999,'Bronze','An expanded inscription area for a favorite line, dedication or family message.','deluxe.webp'),
 item('military','Military remembrance plaque',8999,'Steel','A dignified design with room for a service branch and dates of service.','military.webp'),
 item('family','Family memorial plaque',19999,'Stone','A larger layout for a shared memorial and multiple names.','family.webp')],
 flowers:[
 item('classic','Classic remembrance bouquet',3999,'Everyday','Cream blooms and soft foliage for a simple gesture of remembrance.','flowers.webp'),
 item('rose','White rose arrangement',5999,'Everyday','White roses with a restrained eucalyptus surround.','roses.webp'),
 item('seasonal','Seasonal memorial bouquet',4999,'Seasonal','A rotating arrangement inspired by the flowers of the season.','seasonal.webp'),
 item('sympathy','Premium sympathy arrangement',8999,'Everyday','A fuller white and ivory arrangement with soft greenery.','sympathy.webp'),
 item('patriotic','Patriotic remembrance flowers',6999,'Seasonal','Red, cream and blue flowers for a service remembrance.','patriotic.webp'),
 item('anniversary','Deluxe anniversary arrangement',11999,'Occasions','Blush and ivory blooms arranged for an anniversary or birthday.','anniversary.webp')],
 care:[
 item('basic','Basic gravesite cleaning',4900,'One visit','Clear loose debris and tidy the immediate area around the memorial.','garden.webp'),
 item('headstone','Headstone cleaning',7900,'One visit','A material assessment and a gentle cleaning where cemetery rules permit.','garden.webp'),
 item('assessment','Complete memorial restoration assessment',14900,'Assessment','Receive an illustrative condition report and next-step recommendations.','care-before.webp'),
 item('season-care','Seasonal gravesite maintenance',9900,'Recurring','Schedule a seasonal visit to tidy the site and document its condition.','garden.webp'),
 item('placement','Flower placement and photographic confirmation',3900,'One visit','See a dated photo after a simulated flower placement.','flowers.webp'),
 item('annual','Annual remembrance care plan',29900,'Recurring','Schedule four illustrative care visits with photo updates.','garden.webp')],
 plans:[
 { ...item('essential','Essential',0,'Free','A place to start telling their story.'),cadence:'Free',features:['Memorial page and biography','Small photo gallery','Shareable link and guestbook'] },
 { ...item('legacy','Legacy',2900,'Annual','More space for stories and photographs.'),cadence:'/ year',features:['Expanded gallery and timeline','Candles and custom themes','Anniversary reminders and enhanced sharing'] },
 { ...item('heritage','Heritage',5900,'Annual','A shared space for family history.'),cadence:'/ year',features:['Expanded media and customization','Family collaboration and history','Activity dashboard and premium support concept'] },
 { ...item('forever','Forever',24900,'One-time','A one-time preservation package concept.'),cadence:'one-time',features:['Premium features and expanded media','Family access','Long-term preservation concept'] }]
}
export const occasions = ['One-time delivery','Birthday','Wedding anniversary','Date of passing','Mother’s Day','Father’s Day','Memorial Day','Veterans Day','Christmas','Custom date']
export const money = (cents:number) => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(cents/100)
export function findMemorials(records:Memorial[], filters: {q?:string;birth?:string;death?:string;city?:string;state?:string;cemetery?:string;veteran?:string;sort?:string}) {
  const match = (value:string,query?:string)=>value.toLowerCase().includes((query??'').trim().toLowerCase())
  return records.filter(m=>match([m.name,m.birth,m.death,m.cemetery,m.city,m.state,m.veteran].join(' '),filters.q)
    && match(m.birth.slice(0,4),filters.birth) && match(m.death.slice(0,4),filters.death)
    && match(m.city,filters.city) && match(m.state,filters.state) && match(m.cemetery,filters.cemetery)
    && (filters.veteran!=='yes'||m.veteran) && (filters.veteran!=='no'||!m.veteran))
    .sort((a,b)=>filters.sort==='recent'?b.death.localeCompare(a.death):a.name.localeCompare(b.name))
}
