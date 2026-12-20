import {ArrowUpRight,Plus} from 'lucide-react'
import type {Translate} from './data'

export function Comparison({t}:{t:Translate}){
 const items=[
  ['Open Work Graph','https://openworkgraph.org/','https://openworkgraph.org/',
   t('Пока на этапе проверки модели','Still validating the model'),
   t('По документации OWG, авторы ещё проверяют модель и уточняют спецификацию. В центре проекта — идентификация произведений в разных каталогах. Из такой записи заказчик не узнает, кто изготовил стойку и как найти мастера.','OWG’s documentation describes a design under review, focused on identifying works across catalogs. Matching records for the same work won’t tell a client who built a counter or how to find the maker.'),
   t('В модели OpusKin отправная точка — участие человека в проекте. От стойки можно перейти к Ивану, а от него — к его работам в других странах и отраслях.','OpusKin starts with a person’s contribution to a project. Clients can follow the counter to Ivan and discover his work across countries and industries.')],
  ['Archade','https://archade.app/','https://archade.app/about',
   t('Авторство зависит от подтверждения коллег','Credit depends on corroboration'),
   t('Archade требует, чтобы участие специалиста подтвердили другие люди. Если мастер работал один или команда уже распалась, собрать подтверждения может быть трудно.','Archade requires others to corroborate a contribution. A solo contractor or someone whose team has disbanded may struggle to get that confirmation.'),
   t('Архитектура и строительство — лишь часть задуманного графа. Дизайнер сможет показать рядом интерьер бара и сайт IT-компании. Мастер сможет сам заявить о своей роли. Заказчик отдельно оценивает доказательства — сама запись не гарантирует достоверность.','Our scope goes beyond the built environment. A designer can showcase a bar interior alongside a tech company’s website. OpusKin lets professionals record their own role. Clients assess the evidence separately. A published claim alone is no guarantee.')],
  ['Crew United','https://www.crew-united.com/','https://de.wikipedia.org/wiki/Crew_United',
   t('Публикация через редакцию','Editorial review before publication'),
   t('Новые записи в базе киноиндустрии Crew United проверяет редакция. Специалист зависит от её решения, а работы за пределами съёмочной площадки могут остаться за кадром.','Editors review new entries in the Crew United film database. Contributors depend on editorial decisions, and work outside film production can fall out of view.'),
   t('В OpusKin один мастер сможет связать со своим именем и декорации для фильма, и интерьер ресторана. Каждый поисковый сервис сам решит, какие записи показывать.','OpusKin is designed to link both a film set and a restaurant interior to the same maker. Each search provider decides which records to display.')],
  ['ProdPro','https://prodpro.com/','https://prodpro.com/subscription-agreement',
   t('Ограничения на сбор данных','Limits on data collection'),
   t('Условия подписки ProdPro запрещают автоматический сбор данных сервиса. Разработчик не может просто взять эту базу и запустить свой поиск по съёмочным группам.','ProdPro’s subscription terms prohibit automated data extraction. Developers can’t simply index the service to build their own crew search.'),
   t('Звукорежиссёр сможет показать и съёмки сериала, и работу в концертном зале. Публичные записи предназначены для независимой индексации. Если один поиск не учитывает нужную специализацию, другой сможет её добавить.','A sound engineer can show work on a TV series alongside concert hall projects. OpusKin is designed for independent indexing of public records. If one search tool overlooks a specialty, another can include it.')],
  ['IMDbPro','https://pro.imdb.com/','https://developer.imdb.com/non-commercial-datasets/',
   t('Коммерческий поиск требует отдельных прав','Commercial search needs separate rights'),
   t('IMDb публикует лишь часть базы для личного и некоммерческого использования. Эти условия не позволяют использовать выгрузку как основу платного сервиса подбора команды.','IMDb releases only a subset of its data for personal and non-commercial use. Those terms don’t cover building a paid hiring service on that download.'),
   t('Работы художника в кино, театре и рекламе смогут вести к одному профилю. Модель OpusKin предусматривает коммерческие сервисы поверх общего графа. Разработчики смогут конкурировать качеством поиска по одним и тем же публичным записям.','Film, theatre and advertising credits can all lead to one artist. OpusKin is designed to support commercial services on a shared graph. Developers can compete on search quality using the same public records.')],
  ['OpenAlex','https://openalex.org/','https://openalex.org/',
   t('Вне науки вклад легко упустить','Work outside research falls through the cracks'),
   t('OpenAlex каталогизирует научные работы. По статье об акустике можно найти её авторов, но список авторов не скажет, кто настроил звук в конкретном зале.','OpenAlex catalogs research. An acoustics paper identifies its authors, but the byline won’t tell you who tuned the sound in a particular venue.'),
   t('В OpusKin настройку зала можно оформить как самостоятельный проект и указать роль каждого инженера. Так можно найти и акустика в концертном зале, и кровельщика на стройке.','OpusKin treats tuning the venue as a project in its own right, with a role for each engineer. The same approach works for a roofer on a construction site.')],
  ['Dapping','https://dapp.ing/about','https://dapp.ing/pricing',
   t('Бесплатный поиск и платные фильтры','Free search and paid filters'),
   t('В Dapping можно бесплатно искать специалистов по навыкам, роли и местоположению. Фильтры по подтверждённому опыту работы доступны на платных тарифах Company и Ecosystem.','Dapping offers free search by skill, role and location. Filters for verified work history are available on the paid Company and Ecosystem plans.'),
   t('Команда сможет искать в одном графе и разработчика, и стоматолога для создания медицинского приложения. Независимые команды смогут предлагать бесплатные и платные инструменты для разных отраслей, а заказчик — выбирать между ними.','A team building a dental app could find a developer and a dentist in the same graph. Independent teams can offer free or paid tools across industries, giving clients a choice of providers.')]
 ]
 return <section className="wrap block narrative comparison" aria-labelledby="comparison-title">
  <h2 id="comparison-title">{t('Чем вы отличаетесь?','What sets OpusKin apart?')}</h2>
  <p className="scope">{t('Мы хотим объединить в одном графе людей любых профессий из любой страны — от кровельщика до стоматолога, от мастера маникюра до разработчика. Когда человек меняет отрасль или переезжает, его опыт остаётся с ним.','Our goal is one graph for every profession in every country, from roofers and dentists to nail artists and software developers. People can change industries or cross borders and take their track record with them.')}</p>
  <p className="scope" style={{marginTop:'1em'}}>
   {t('Мы хотим сделать граф OpusKin открытым и децентрализованным. Независимые участники сети будут хранить копии графа, а любой разработчик сможет создать на его основе свой сервис.','We want OpusKin to be an open, decentralized graph. Independent participants will keep copies of the graph, and any developer will be able to build a service on top of it.')}
  </p>
  <p className="scope" style={{marginTop:'1em'}}>
   <strong>{t('Пользоваться OpusKin можно будет бесплатно','You’ll be able to use OpusKin for free')}<sup>*</sup>.</strong>{' '}
   {t('Вы сможете просматривать проекты и прослеживать связи между людьми и компаниями напрямую, без стороннего поискового сервиса.','You’ll be able to browse projects and follow connections between people and companies directly, without a third-party search engine.')}
  </p>
  <small style={{display:'block',margin:'0.75em 0 1.5em',lineHeight:1.55}}>
   {t('* Для публикации записи без комиссии нужно будет выполнить вычисления (Proof of Work) на своём оборудовании. Если собственных мощностей не хватает, вычисления можно будет заказать за плату. Сторонние поисковые сервисы могут устанавливать свои тарифы.','* To publish a record without paying a fee, you’ll need to complete the proof of work on your own hardware. If you don’t have enough computing power, you can pay someone else to do it. Third-party search services may charge their own fees.')}
  </small>
  {items.map(([name,url,source,title,limit,alternative])=>
   <div className="comparison-row" key={name}>
    <a href={url} target="_blank" rel="noopener noreferrer">{name}<ArrowUpRight size={16}/></a>
    <details>
     <summary aria-label={t('Сравнение с ','Compare with ')+name}><Plus size={20}/></summary>
     <h3>{title}</h3>
     <p>{limit}</p>
     <p><strong>{t('Замысел OpusKin','OpusKin’s approach')}</strong> {alternative}</p>
     <a href={source} target="_blank" rel="noopener noreferrer">{t('Источник','Source')} <ArrowUpRight size={14}/></a>
    </details>
   </div>)}
 </section>
}
