import {Comparison} from './Comparison'
import {useEffect,useRef,useState} from 'react'
import {ArrowLeft,ArrowRight,ArrowUpRight,ArrowDown,ArrowUp,ChevronRight,Menu,X,Globe2,Plus,Search,CodeXml,Cpu,MousePointer2,BookOpen} from 'lucide-react'
import {content,type Id,type Translate} from './data'
import {paint} from './network'
import {findPath,neighbors} from './graph'

export type Settings={github:string;email:string;url:string}
type Panel=Id|'repo'|'concept'
const positions: Partial<Record<Id,number[]>>={
 anna:[205,126,82], mike:[500,204,76], ilya:[427,540,65],
 eva:[93,315,57],sofia:[557,391,51],leo:[240,485,55],
 concert:[364,249], building:[174,400]
}
function Github(){
 return <svg viewBox="0 0 16 16" width="19" height="19" aria-hidden="true" fill="currentColor"><path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.39l-.01-1.49c-2.23.49-2.7-1.07-2.7-1.07-.36-.93-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.22.83 1.22.83.72 1.22 1.88.87 2.34.66.07-.52.28-.87.51-1.07-1.78-.2-3.65-.89-3.65-3.96 0-.88.31-1.59.82-2.15-.08-.2-.35-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 3.74c.68 0 1.36.09 2 .27 1.53-1.03 2.2-.82 2.2-.82.43 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.08-1.88 3.76-3.66 3.96.29.25.54.74.54 1.49l-.01 2.29c0 .22.15.46.55.39A8 8 0 0 0 8 0Z"/></svg>
}
function Logo(){return <a className="brand" href="#top"><img src="./mark.svg" alt="" width="37" height="37"/>Social Chain</a>}
function Sphere({open,t}:{open:(id:Id)=>void;t:Translate}){
 const canvas=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{if(canvas.current)paint(canvas.current)},[])
 const {nodes}=content(t)
 return <div className="network" role="group" aria-label={t('Демонстрационный граф','Example graph')}>
  <canvas ref={canvas} aria-hidden="true" />
  <svg className="links" viewBox="0 0 660 660" fill="none" aria-hidden="true">
   <g stroke="#536bfa" strokeWidth="1.25" opacity=".82">
    <path d="M93 315Q128 182 205 126Q344 54 500 204Q572 266 557 391Q543 484 427 540Q320 564 240 485Q123 460 93 315Z" strokeDasharray="4 5"/>
    <path d="M205 126Q204 229 364 249Q441 247 500 204M93 315Q206 309 364 249Q431 374 427 540M240 485Q240 328 364 249M93 315Q98 354 174 400Q409 481 557 391M205 126Q260 300 174 400"/>
   </g>
   {[[164,183],[383,95],[265,282],[305,425],[485,477],[529,285],[324,562],[114,391],[461,325],[260,192],[167,470],[472,140],[346,364],[243,382],[95,233],[584,312]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={i%3?5:7} fill="#435efe" stroke="white" strokeWidth="2"/><circle className="pulse" style={{animationDelay:-i*.68+'s'}} cx={x} cy={y} r="12" fill="#435efe" /></g>)}
  </svg>
  {(Object.keys(positions) as Id[]).map(id=>{
   const [x,y,size]=positions[id]!, [name,role]=nodes[id]
   return <button key={id} onClick={()=>open(id)} aria-label={name+', '+role} className={size?'avatar '+id:'project '+id} style={{left:x/6.6+'%',top:y/6.6+'%',width:size?size/6.6+'%':undefined}}>
    <img alt="" src={'./photos/'+id+'.jpg'}/>{size ? <span>{name}</span>:<span><small>{role}</small>{name}</span>}
   </button>
  })}
 </div>
}
function App({settings}:{settings:Settings}){
 const [en,language]=useState(false),[menu,toggle]=useState(false),[panel,setPanel]=useState<Panel|null>(null),[selected,select]=useState(0)
 const dialog=useRef<HTMLDialogElement>(null)
 const t:Translate=(ru,eng)=>en?eng:ru
 const {nodes,jobs,faq}=content(t)
 const [,query,who,why]=jobs[selected]
 const path=findPath('leaf',who)
 const [trail,setTrail]=useState<Id[]>([])
 function follow(id:Id){
  if(current) setTrail(previous=>[...previous,current])
  setPanel(id)
 }
 function previousCard(){
  if(!trail.length)return
  setPanel(trail[trail.length-1])
  setTrail(trail.slice(0,-1))
 }
 const sections=[['idea',t('Как это работает','How it works')],['demo',t('Демо','Demo')],['developers',t('Разработчикам','Developers')],['faq','FAQ']]
 useEffect(()=>{
  try{language(localStorage.getItem('sc-lang')==='en')}catch{}
  const close=(e:KeyboardEvent)=>{if(e.key==='Escape')toggle(false)}
  window.addEventListener('keydown',close)
  return ()=>window.removeEventListener('keydown',close)
 },[])
 useEffect(()=>{
  document.documentElement.lang=en?'en':'ru'
  document.title=t('Social Chain — открытый граф профессиональных связей','Social Chain — the open professional graph')
 },[en])
 useEffect(()=>{
  if(panel && dialog.current){
   if(!dialog.current.open)dialog.current.showModal()
   dialog.current.scrollTop=0
   dialog.current.querySelector('button')?.focus({preventScroll:true})
  }else {
   dialog.current?.close()
   setTrail(previous=>previous.length?[]:previous)
  }
 },[panel])
 function git(extra=''){
  const body=<><Github/>GitHub<ArrowUpRight size={16}/></>
  return /^https:\/\/github\.com\//.test(settings.github)?<a className={'git '+extra} href={settings.github} target="_blank" rel="noopener noreferrer">{body}</a>:<button className={'git '+extra} onClick={()=>{toggle(false);setPanel('repo')}}>{body}</button>
 }
 const list=sections.map(([key,label])=><a key={key} href={'#'+key} onClick={()=>toggle(false)}>{label}</a>)
 const current=panel&&panel!=='repo'&&panel!=='concept'?panel:null
 return <>
 <header id="top"><div className="wrap bar">
  <Logo/><nav className={menu?'open':''} aria-label={t('Разделы','Sections')}>{list}{git('inmenu')}</nav>
  <div className="utilities">
   <button className="language" aria-label={en?'Переключить на русский':'Switch to English'} onClick={()=>{language(!en);try{localStorage.setItem('sc-lang',en?'ru':'en')}catch{}}}><Globe2 size={17}/>{en?'RU':'EN'}</button>
   {git('headgit')}<button className="burger" aria-label={t('Меню','Menu')} aria-expanded={menu} onClick={()=>toggle(!menu)}>{menu?<X/>:<Menu/>}</button>
  </div>
 </div></header>
 <main onClick={()=>toggle(false)}>
 <section className="hero"><div className="wrap intro">
  <div className="pitch">
   <div className="eyebrow"><i/>{t('Люди, компании и проекты','People, companies and projects')}</div>
   <h1>{t('Находите людей','Find people')}<br/><em>{t('через проекты','through projects')}</em></h1>
   <p>{t('Впечатлил звук в зале? Найдите инженера по акустике и узнайте, кто может вас познакомить.','Love the sound in a concert hall? Find the engineer behind it and see who you know that could introduce you.')}</p>
   <p className="solution">{t('В Social Chain исполнители отмечают проекты, которыми гордятся, а заказчики находят их по работе, которая говорит сама за себя.','On Social Chain, professionals share projects they’re proud of, and clients find them through work that speaks for itself.')}</p>
   <div className="actions"><a className="primary" href="#demo">{t('Попробовать демо','Explore the demo')}<ArrowRight size={19}/></a>
   <button className="secondary" onClick={()=>setPanel('concept')}><BookOpen size={18}/>{t('О проекте','The concept')}</button></div>
  </div>
  <div className="illustration"><Sphere open={setPanel} t={t}/><div className="hint"><MousePointer2 size={15}/>{t('Нажмите на участника или проект','Select a person or a project')}</div></div>
 </div></section>
 <section className="wrap narrative" aria-labelledby="problem-title">
  <h2 id="problem-title">{t('Какая проблема решается','The problem we solve')}</h2>
  <div className="stories">
   <article>
    <div className="kicker">{t('Заказчик','Client')}</div>
    <h3>{t('Как найти тех, кто это сделал?','How do I find the team behind this?')}</h3>
    <p>{t('Я открываю ресторан. Недавно зашёл к соседям и весь ужин разглядывал зал. Тёплый свет, дубовые панели, барная стойка — именно такую атмосферу я хочу у себя.','I’m opening a restaurant. The other night I spent dinner admiring the place next door. The warm lighting, the oak panels, the bar — that’s exactly the atmosphere I want.')}</p>
    <p>{t('Я мог бы неделями листать портфолио, но я уже выбрал команду. Осталось узнать, кто спроектировал этот зал и какая бригада воплотила проект.','I could spend weeks browsing portfolios, but I’ve already picked my team. I just need to know who designed this room and who built it.')}</p>
   </article>
   <article>
    <div className="kicker">{t('Исполнитель','Professional')}</div>
    <h3>{t('Хочу, чтобы меня нашли по моей работе','I want my work to lead clients to me')}</h3>
    <p>{t('Эту барную стойку сделал я. Я вручную подбирал рисунок дуба, чтобы он переходил с одной панели на другую. Этой работой я горжусь.','I built that bar. I matched the oak grain by hand so it flows from one panel to the next. I’m proud of that work.')}</p>
    <p>{t('На десятке сайтов моё резюме теряется среди сотен других. Я не хочу зависеть от сарафанного радио. Хочу, чтобы тот, кому понравилась стойка, мог сразу связаться со мной.','My résumé gets buried among hundreds of others on a dozen job sites. I don’t want to rely on word of mouth alone. Anyone who loves that bar should be able to reach me directly.')}</p>
   </article>
  </div>
 </section>
 <section className="wrap block narrative" id="idea" aria-labelledby="idea-title">
  <h2 id="idea-title">{t('Как это работает','How it works')}</h2>
  <div className="stories">
   <article>
    <div className="kicker">{t('Исполнитель','Professional')}</div>
    <h3>{t('Иван оставляет свою подпись под работой','Ivan puts his name to his work')}</h3>
    <p>{t('Бар «Рубль и бокал» заказал Ивану дубовую стойку. Иван добавляет проект в свой профиль, указывает, для кого работал, и рассказывает, что сделал сам — от первых эскизов до подгонки панелей.','The Ruble & Glass bar commissioned Ivan to build an oak counter. He adds the project to his profile, names the client and describes his role, from sketching the design to fitting the panels.')}</p>
    <p>{t('Так в социальном графе появляется связь между мастером, проектом и баром.','This connects the maker, the project and the bar in the social graph.')}</p>
    <div className="project-chain">
     <span>{t('Иван','Ivan')}<small>{t('Исполнитель','Professional')}</small></span>
     <ArrowRight aria-hidden="true"/>
     <span>{t('Проектирование барной стойки','Bar counter design')}<small>{t('Проект','Project')}</small></span>
     <ArrowRight aria-hidden="true"/>
     <span>{t('«Рубль и бокал»','Ruble & Glass')}<small>{t('Организация','Organization')}</small></span>
    </div>
   </article>
   <article>
    <div className="kicker">{t('Заказчик','Client')}</div>
    <h3>{t('Ресторатор находит мастера по одной детали','One detail leads a restaurateur to Ivan')}</h3>
    <p>{t('Ресторатору понравился интерьер «Рубля и бокала». Особенно запомнилась дубовая стойка. На странице бара он открывает проект стойки, переходит в профиль Ивана и видит все работы, которыми мастер поделился.','A restaurateur loves the interior at Ruble & Glass. The oak counter catches his eye. From the bar’s page, he opens the counter design project and follows the link to Ivan’s profile to see everything Ivan has shared.')}</p>
    <p>{t('А кто придумал освещение и спроектировал зал? От страницы бара можно пойти по другим веткам графа, познакомиться со всей командой и выбрать, кого пригласить в свой ресторан.','Who designed the lighting and planned the dining room? Back on the bar’s page, the restaurateur can follow other connections, explore the whole team’s work and decide whom to bring on board for his own restaurant.')}</p>
   </article>
  </div>
 </section>
 <section id="demo" className="wrap demo">
  <div className="kicker">{t('Демо • Вымышленные данные','Demo • Fictional data')}</div>
  <h2>{t('Через кого познакомиться?','Who can introduce you?')}</h2>
  <p>{t('Представьте, что вы открыли ресторан «Лист» и теперь ищете команду для концертного зала. Выберите, кто вам нужен.','Imagine you opened the Leaf restaurant and now need a team for a concert hall. Choose who you’re looking for.')}</p>
  <div className="chips">{jobs.map(([name],i)=><button key={i} aria-pressed={i===selected} onClick={()=>select(i)}>{name}</button>)}</div>
  <div className="example" aria-live="polite">
   <div className="query"><Search size={22}/>{query}</div>
   <div className="route">{path.map((id,i)=><div key={id}><button onClick={()=>setPanel(id)}>
    <img loading="lazy" src={'./photos/'+id+'.jpg'} alt=""/><span><b>{nodes[id][0]}</b><small>{nodes[id][1]}</small></span></button>{i<path.length-1&&<ChevronRight/>}</div>)}</div>
   <div className="reason"><p>{why}</p><button className="link" onClick={()=>setPanel(who)}>{t('Карточка специалиста','View profile')}<ArrowRight size={17}/></button></div>
  </div>
 </section>
 <section id="developers" className="wrap block dev">
  <div><div className="kicker">{t('Разработчикам','Developers')}</div>
   <h2>{t('Открытые данные.','Open data.')}<br/>{t('Ваши сервисы.','Your services.')}</h2>
   <p>{t('Social Chain задуман как общедоступный граф на блокчейне без единоличного владельца. Разные команды смогут строить продукты на одних и тех же связях.','Social Chain is designed as a public blockchain graph with no single owner. Independent teams can build different products on the same connections.')}</p>
   {git('devgit')}
  </div>
  <div className="options">
   <article><CodeXml/><div><h3>{t('Поиск по подписке','Search subscriptions')}</h3><p>{t('Объедините семантический поиск по описаниям с обходом графа. Предложите агентствам подбор команд, которые уже выполнили вместе два похожих проекта.','Combine semantic search with graph traversal. Offer agencies a way to find teams who have already delivered two similar projects together.')}</p><button className="link" onClick={()=>setPanel('concept')}>{t('Читать концепцию','Read the concept')}<ArrowRight size={17}/></button></div></article>
   <article><Cpu/><div><h3>{t('Комиссия за публикацию','Publication fees')}</h3><p>{t('Для записи в цепь требуется вычислительная работа (Proof of Work). Автор может выполнить её сам или заплатить оператору, который предоставит мощности.','Publishing requires computational work (Proof of Work). Authors can do it themselves or pay an operator for computing power.')}</p></div></article>
  </div>
  <details className="graph-code">
   <summary><span><CodeXml size={21}/>{t('Как демо находит связь','How the demo finds a connection')}</span><Plus size={19}/></summary>
   <p>{t('Карточки образуют вершины графа. Участие в проекте или работа в студии связывает две вершины. Для поиска из ресторана «Лист» мы сначала проходим по его команде, затем по другим работам этих людей и их коллегам.','Profiles form the nodes. A project credit or a role at a studio connects two nodes. Starting at the Leaf restaurant, we visit its team, then their other work and the people involved.')}</p>
   <pre><code>{JSON.stringify({from:'leaf',to:who,path},null,2)}</code></pre>
   <p>{t('Здесь поиск в ширину находит один из кратчайших путей по локальным данным. В поисковом сервисе семантический поиск мог бы сначала подобрать специалистов по описанию задачи.','The demo uses breadth-first search on local data to find a shortest path. A search service could first use semantic search to match the brief to relevant specialists.')}</p>
   <a className="link" href="#demo">{t('Сменить задачу','Change the task')}<ArrowUp size={16}/></a>
  </details>
 </section>
 <Comparison t={t}/>
 <section id="faq"><div className="wrap block faq"><div><div className="kicker">FAQ</div><h2>{t('Частые вопросы','Common questions')}</h2></div>
  <div>{faq.map(([q,a],i)=><details key={i}><summary>{q}<Plus size={19}/></summary><p>{a}</p></details>)}</div>
 </div></section>
 </main>
 <footer className="wrap"><Logo/><button onClick={()=>setPanel('concept')}>{t('Концепция','Concept')}</button>{git('plain')}{settings.email&&<a href={'mailto:'+settings.email}>{t('Связаться','Contact')}</a>}<a className="back" href="#top">{t('Наверх','Back to top')}<ArrowUp size={16}/></a></footer>
 <dialog ref={dialog} onClose={()=>setPanel(null)} onClick={e=>{if(e.target===dialog.current)setPanel(null)}} aria-labelledby="modal-title">
  <div className="sheet"><button className="close" aria-label={t('Закрыть','Close')} onClick={()=>setPanel(null)}><X/></button>
   {current&&<>{trail.length>0&&<button className="link prev-card" onClick={previousCard}><ArrowLeft size={17}/>{nodes[trail[trail.length-1]][0]}</button>}
   <img className="profile" src={'./photos/'+current+'.jpg'} alt=""/><small>{nodes[current][1]}</small><h2 id="modal-title">{nodes[current][0]}</h2><p>{nodes[current][2]}</p><h4>{t('Связи','Connections')}</h4>
   {neighbors(current).map(id=><button key={id} className="related" onClick={()=>follow(id)}>
    <img alt="" src={'./photos/'+id+'.jpg'}/>
    <span>{nodes[id][0]}<small>{nodes[id][1]}</small></span><ChevronRight size={18}/>
   </button>)}
   <small className="disclaimer">{t('Демонстрационный граф. Все персонажи вымышлены.','Sample graph. All characters are fictional.')}</small></>}
   {panel==='repo'&&<><Github/><h2 id="modal-title">{t('Проект на GitHub','Project on GitHub')}</h2><p>{t('Публичной ссылки на репозиторий пока нет. Изучите идею Social Chain и примеры сервисов, которые можно построить на графе.','The repository link is not public yet. Explore the idea behind Social Chain and the products you could build on the graph.')}</p><button className="primary" onClick={()=>setPanel('concept')}>{t('Открыть концепцию','Read the concept')}<ArrowRight/></button></>}
   {panel==='concept'&&<><div className="kicker">{t('Концепция','Concept')}</div><h2 id="modal-title">Social Chain</h2>
    <p>{t('Контакты остались в Telegram, портфолио в соцсетях, опыт в резюме. Вы можете годами работать с одними и теми же людьми и ни разу не встретиться.','Contacts in chats, portfolios on social media, experience on a résumé. You can work with the same people for years and never meet.')}</p>
    <h3>{t('От работы к людям','From work to people')}</h3><p>{t('В SC человек, компания и проект получают собственные карточки. Каждый решает, о каких работах рассказать. Участие в общем проекте связывает карточки, а поисковик помогает найти путь между ними.','People, businesses and projects have profiles. Everyone chooses which work to share. A project connects its participants and a search service can trace paths between them.')}</p>
    <h3>{t('Один граф, разные поисковики','One graph, many search engines')}</h3><p>{t('Архитектурному бюро важна история реконструкций, рекрутеру — опыт запуска платёжных систем. Для каждого можно построить свой поисковик, который понимает язык отрасли. Открытая история проектов остаётся общей.','Architects look for restoration projects. Recruiters may care about experience with payment systems. Each group can use a search engine fluent in its field, drawing on a shared history of projects.')}</p>
    <h3>{t('Кто владеет сетью?','Who owns the network?')}</h3><p>{t('Идея SC в том, чтобы независимые участники хранили граф совместно. С ростом цепочки сложность публикации увеличивается, и операторы могут зарабатывать на выполнении вычислений для других участников.','Independent participants maintain the graph together. As the chain grows, publishing becomes more computationally demanding. Operators can earn fees by doing this work for others.')}</p>
    <a className="primary" href="#demo" onClick={()=>setPanel(null)}>{t('К демонстрации','Try the demo')}<ArrowDown size={18}/></a></>}
  </div>
 </dialog>
 </>
}
export default App
