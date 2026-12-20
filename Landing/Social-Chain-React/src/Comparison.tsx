import {ArrowUpRight,Plus} from 'lucide-react'
import type {Translate} from './data'

export function Comparison({t}:{t:Translate}){
 const items=[
  ['Open Work Graph','https://openworkgraph.org/','https://openworkgraph.org/',
   t('Пока на этапе проверки модели','Still validating the model'),
   t('По документации OWG, авторы ещё проверяют модель и уточняют спецификацию. В центре проекта — идентификация произведений в разных каталогах. Из такой записи заказчик не узнает, кто изготовил стойку и как найти мастера.','OWG’s documentation describes a design under review, focused on identifying works across catalogs. Matching records for the same work won’t tell a client who built a counter or how to find the maker.'),
   t('В модели Social Chain отправная точка — участие человека в проекте. От стойки можно перейти к Ивану, а от него — к его работам в других странах и отраслях.','Social Chain starts with a person’s contribution to a project. Clients can follow the counter to Ivan and discover his work across countries and industries.')],
  ['Archade','https://archade.app/','https://archade.app/about',
   t('Авторство зависит от подтверждения коллег','Credit depends on corroboration'),
   t('Archade требует, чтобы участие специалиста подтвердили другие люди. Если мастер работал один или команда уже распалась, собрать подтверждения может быть трудно.','Archade requires others to corroborate a contribution. A solo contractor or someone whose team has disbanded may struggle to get that confirmation.'),
   t('Архитектура и строительство — лишь часть задуманного графа. Дизайнер сможет показать рядом интерьер бара и сайт IT-компании. Мастер сможет сам заявить о своей роли. Заказчик отдельно оценивает доказательства — сама запись не гарантирует достоверность.','Our scope goes beyond the built environment. A designer can showcase a bar interior alongside a tech company’s website. Social Chain lets professionals record their own role. Clients assess the evidence separately. A published claim alone is no guarantee.')],
  ['Crew United','https://www.crew-united.com/','https://de.wikipedia.org/wiki/Crew_United',
   t('Публикация через редакцию','Editorial review before publication'),
   t('Новые записи в базе киноиндустрии Crew United проверяет редакция. Специалист зависит от её решения, а работы за пределами съёмочной площадки могут остаться за кадром.','Editors review new entries in the Crew United film database. Contributors depend on editorial decisions, and work outside film production can fall out of view.'),
   t('В Social Chain один мастер сможет связать со своим именем и декорации для фильма, и интерьер ресторана. Каждый поисковый сервис сам решит, какие записи показывать.','Social Chain is designed to link both a film set and a restaurant interior to the same maker. Each search provider decides which records to display.')],
  ['ProdPro','https://prodpro.com/','https://prodpro.com/subscription-agreement',
   t('Ограничения на сбор данных','Limits on data collection'),
   t('Условия подписки ProdPro запрещают автоматический сбор данных сервиса. Разработчик не может просто взять эту базу и запустить свой поиск по съёмочным группам.','ProdPro’s subscription terms prohibit automated data extraction. Developers can’t simply index the service to build their own crew search.'),
   t('Звукорежиссёр сможет показать и съёмки сериала, и работу в концертном зале. Публичные записи предназначены для независимой индексации. Если один поиск не учитывает нужную специализацию, другой сможет её добавить.','A sound engineer can show work on a TV series alongside concert hall projects. Social Chain is designed for independent indexing of public records. If one search tool overlooks a specialty, another can include it.')],
  ['IMDbPro','https://pro.imdb.com/','https://developer.imdb.com/non-commercial-datasets/',
   t('Коммерческий поиск требует отдельных прав','Commercial search needs separate rights'),
   t('IMDb публикует лишь часть базы для личного и некоммерческого использования. Эти условия не позволяют использовать выгрузку как основу платного сервиса подбора команды.','IMDb releases only a subset of its data for personal and non-commercial use. Those terms don’t cover building a paid hiring service on that download.'),
   t('Работы художника в кино, театре и рекламе смогут вести к одному профилю. Модель Social Chain предусматривает коммерческие сервисы поверх общего графа. Разработчики смогут конкурировать качеством поиска по одним и тем же публичным записям.','Film, theatre and advertising credits can all lead to one artist. Social Chain is designed to support commercial services on a shared graph. Developers can compete on search quality using the same public records.')],
  ['OpenAlex','https://openalex.org/','https://openalex.org/',
   t('Вне науки вклад легко упустить','Work outside research falls through the cracks'),
   t('OpenAlex каталогизирует научные работы. По статье об акустике можно найти её авторов, но список авторов не скажет, кто настроил звук в конкретном зале.','OpenAlex catalogs research. An acoustics paper identifies its authors, but the byline won’t tell you who tuned the sound in a particular venue.'),
   t('В Social Chain настройку зала можно оформить как самостоятельный проект и указать роль каждого инженера. Так можно найти и акустика в концертном зале, и кровельщика на стройке.','Social Chain treats tuning the venue as a project in its own right, with a role for each engineer. The same approach works for a roofer on a construction site.')],
  ['Dapping','https://dapp.ing/about','https://dapp.ing/pricing',
   t('Поиск по графу платный','Graph search is a paid feature'),
   t('Dapping предлагает компаниям платный поиск специалистов в криптоиндустрии и ИИ. Даже для разового подбора мастера доступ к фильтрам по подтверждённому опыту зависит от тарифа.','Dapping sells graph search to companies hiring in crypto and AI. Even for a one-off hire, filtering by verified experience depends on the company’s plan.'),
   t('Команда сможет искать в одном графе и разработчика, и стоматолога для создания медицинского приложения. Независимые команды смогут предлагать бесплатные и платные инструменты для разных отраслей, а заказчик — выбирать между ними.','A team building a dental app could find a developer and a dentist in the same graph. Independent teams can offer free or paid tools across industries, giving clients a choice of providers.')]
 ]
 return <section className="wrap block narrative comparison" aria-labelledby="comparison-title">
  <h2 id="comparison-title">{t('Чем вы отличаетесь?','What sets Social Chain apart?')}</h2>
  <p className="scope">{t('Мы хотим объединить в одном графе людей любых профессий из любой страны — от кровельщика до стоматолога, от мастера маникюра до разработчика. Когда человек меняет отрасль или переезжает, его опыт остаётся с ним.','Our goal is one graph for every profession in every country, from roofers and dentists to nail artists and software developers. People can change industries or cross borders and take their track record with them.')}</p>
  {items.map(([name,url,source,title,limit,alternative])=>
   <div className="comparison-row" key={name}>
    <a href={url} target="_blank" rel="noopener noreferrer">{name}<ArrowUpRight size={16}/></a>
    <details>
     <summary aria-label={t('Сравнение с ','Compare with ')+name}><Plus size={20}/></summary>
     <h3>{title}</h3>
     <p>{limit}</p>
     <p><strong>{t('Замысел Social Chain','Social Chain’s approach')}</strong> {alternative}</p>
     <a href={source} target="_blank" rel="noopener noreferrer">{t('Источник','Source')} <ArrowUpRight size={14}/></a>
    </details>
   </div>)}
 </section>
}
