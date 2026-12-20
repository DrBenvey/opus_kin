import {useEffect,useState} from 'react'
import {ArrowLeft,ArrowUpRight,Building2,Code2,HeartPulse,Music,Utensils,RotateCcw} from 'lucide-react'
import type {Translate} from './data'
import './demo.css'

type Point=[number,number]
type Vertex={title:string,info:string,pos:Point,photo?:string,icon?:typeof Building2}
function network(t:Translate){
 const orgs:Vertex[]=[
  {title:t('Рубль и бокал','Ruble & Glass'),info:t('Бар · Тбилиси','Bar · Tbilisi'),pos:[130,86],icon:Utensils},
  {title:'Pixel Bay',info:t('IT-компания · Берлин','Tech company · Berlin'),pos:[970,86],icon:Code2},
  {title:t('Фабрика','Factory Hall'),info:t('Концертный зал · Рига','Concert hall · Riga'),pos:[130,614],icon:Music},
  {title:'Luma Dental',info:t('Стоматология · Прага','Dental clinic · Prague'),pos:[970,614],icon:HeartPulse}
 ]
 const people:Vertex[]=[
  {photo:'leo',title:t('Лев Ким','Leo Kim'),info:t('Фотограф','Photographer'),pos:[550,85]},
  {photo:'ilya',title:t('Илья Миронов','Ilya Mironov'),info:t('Художник по свету','Lighting designer'),pos:[110,350]},
  {photo:'anna',title:t('Анна Левина','Anna Levine'),info:t('Архитектор','Architect'),pos:[550,615]},
  {photo:'sofia',title:t('София Соколова','Sofia Sokolova'),info:t('Разработчик','Developer'),pos:[990,350]},
  {photo:'eva',title:t('Ева Адамс','Eva Adams'),info:t('Дизайнер','Designer'),pos:[408,350]},
  {photo:'mike',title:t('Михаил Орлов','Michael Orlov'),info:t('Инженер-акустик','Acoustic engineer'),pos:[692,350]}
 ]
 // Each group of four projects belongs to one organization. Crew indices refer to people above.
 const work:[string,number[]][]=[
  [t('Съёмка меню','Menu photos'),[0]],[t('Интерьер бара','Bar interior'),[0,4]],
  [t('Свет в зале','Dining lights'),[1]],[t('Барная стойка','Bar counter'),[1,4]],
  [t('Фото команды','Team portraits'),[0]],[t('Сайт студии','Studio website'),[0,4]],
  [t('Личный кабинет','Client portal'),[3]],[t('Видеозвонки','Video calls'),[3,5]],
  [t('Реконструкция','Renovation'),[2]],[t('Фойе','Foyer'),[2,5]],
  [t('Свет для сцены','Stage lighting'),[1]],[t('Вывеска','Signage'),[1,4]],
  [t('Входная группа','Entrance'),[2]],[t('Тихие кабинеты','Quiet rooms'),[2,5]],
  [t('Онлайн-запись','Booking app'),[3]],[t('Телемедицина','Telehealth'),[3,5]]
 ]
 function typeOfCrew(crew:number[]){
  return crew.map(index=>people[index].info).join(' · ')
 }
 const slots:Point[]=[[333,55],[350,164],[100,208],[246,236]]
 const edges:Point[]=[]
 const projects=work.map(([title,crew],i):Vertex=>{
  const org=Math.floor(i/4),id=orgs.length+people.length+i
  edges.push([org,id])
  crew.forEach(person=>edges.push([orgs.length+person,id]))
  const [x,y]=slots[i%4]
  return {title,info:typeOfCrew(crew),pos:[org%2?1100-x:x,org>=2?700-y:y]}
 })
 return {vertices:[...orgs,...people,...projects],edges}
}

export function Demo({t}:{t:Translate}){
 const {vertices,edges}=network(t)
 const [history,setHistory]=useState([8])
 const [hover,setHover]=useState<number|null>(null)
 const [compact,setCompact]=useState(false)
 useEffect(()=>{
  const media=matchMedia('(max-width: 930px)')
  const update=()=>{setCompact(media.matches);setHover(null)}
  update()
  media.addEventListener('change',update)
  return ()=>media.removeEventListener('change',update)
 },[])
 const selected=history[history.length-1]
 const focus=compact?selected:hover??selected
 const neighbors=(id:number)=>edges.flatMap(([a,b])=>a===id?[b]:b===id?[a]:[])
 const adjacent=neighbors(focus)
 const active=vertices[selected]
 const type=(v:Vertex)=>v.icon?t('Организация','Organization'):v.photo?t('Специалист','Professional'):t('Проект','Project')
 const points=vertices.map((v,id):Point=>{
  if(!compact)return v.pos
  if(id===selected)return [180,175]
  const i=adjacent.indexOf(id)
  return [adjacent.length===2||adjacent.length===3&&i===2?180:i%2?265:95,i>=2||adjacent.length===2&&i===1?300:50]
 })
 function choose(id:number){
  setHover(null)
  if(id!==selected)setHistory(h=>[...h.slice(-49),id])
 }
 const [w,h]=compact?[360,350]:[1100,700]
 return <section id="demo" className="wrap block narrative explorer">
  <div className="kicker">{t('Демо · вымышленные данные','Demo · fictional data')}</div>
  <h2>{t('Один граф, разные профессии','One graph, many professions')}</h2>
  <p>{t('Ева оформила бар в Тбилиси и сайт студии в Берлине. Выберите проект, чтобы увидеть всю команду, или человека, чтобы изучить его работы.','Eva designed a bar in Tbilisi and a studio website in Berlin. Select a project to meet the team or a person to see their work.')}</p>
  <div className="atlas">
   <div className="atlas-tools">
    <span>{t('4 организации · 16 проектов · 6 специалистов','4 organizations · 16 projects · 6 people')}</span>
    <button disabled={history.length===1} aria-label={t('Назад','Back')} onClick={()=>setHistory(h=>h.slice(0,-1))}><ArrowLeft size={18}/></button>
    <button aria-label={t('К началу','Reset')} onClick={()=>setHistory([8])}><RotateCcw size={17}/></button>
   </div>
   <div className={'map-area'+(compact?' compact':'')} style={{aspectRatio:w+'/'+h}} onMouseLeave={()=>setHover(null)}>
    <svg viewBox={'0 0 '+w+' '+h} aria-hidden="true">
     {[false,true].map(lit=>edges.map(([a,b])=>{
      if((a===focus||b===focus)!==lit||compact&&!lit)return null
      const [x,y]=points[a],[u,v]=points[b]
      return <line key={a+'-'+b} x1={x} y1={y} x2={u} y2={v} className={lit?'lit':''}/>
     }))}
    </svg>
    {vertices.map((v,id)=>{
     const near=adjacent.includes(id)
     if(compact&&!near&&selected!==id)return null
     const [x,y]=points[id]
     return <button key={id} className={'vertex '+(v.photo?'person':v.icon?'org':'work')+(focus===id?' chosen':near?' near':'')}
      style={{left:x/w*100+'%',top:y/h*100+'%'}} aria-label={type(v)+' · '+v.title} aria-pressed={selected===id}
      onMouseEnter={()=>setHover(id)} onMouseLeave={()=>setHover(null)} onClick={()=>choose(id)}>
      {v.photo&&<img src={'./photos/'+v.photo+'.jpg'} alt=""/>}
      {v.icon&&<v.icon/>}
      <span>{v.title}</span>
     </button>
    })}
   </div>
   <div className="inspector">
    <div aria-live="polite"><small>{type(active)}</small><h3>{active.title}</h3><span>{active.info}</span></div>
    <div>{neighbors(selected).map(i=><button key={i} onClick={()=>choose(i)}>{vertices[i].title}<ArrowUpRight size={14}/></button>)}</div>
   </div>
  </div>
 </section>
}
