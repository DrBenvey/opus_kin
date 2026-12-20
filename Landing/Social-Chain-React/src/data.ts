export type Translate=(ru:string,en:string)=>string
export function content(t:Translate){
 const nodes = {
  anna:[t('Анна Левина','Anna Levine'),t('Архитектор','Architect'),t('Проектирует общественные пространства в старых промышленных зданиях.','Designs public spaces inside former industrial buildings.')],
  mike:[t('Михаил Орлов','Michael Orlov'),t('Инженер-акустик','Acoustic engineer'),t('Работает над акустикой камерных залов и музыкальных клубов.','Designs acoustics for chamber halls and music venues.')],
  ilya:[t('Илья Миронов','Ilya Mironov'),t('Художник по свету','Lighting designer'),t('Проектирует сценическое освещение. Уже работал с вами над рестораном «Лист».','Designs stage lighting. You worked together on the Leaf restaurant.')],
  eva:[t('Ева Адамс','Eva Adams'),t('Дизайнер','Designer'),t('Создаёт навигацию и визуальный стиль для культурных пространств.','Creates wayfinding systems and visual identities for cultural venues.')],
  leo:[t('Лев Ким','Leo Kim'),t('Продюсер','Producer'),t('Запускает концертные площадки и собирает команды для фестивалей.','Launches music venues and puts together festival teams.')],
  sofia:[t('София Соколова','Sofia Sokolova'),t('Архитектор','Architect'),t('Работает с историческими интерьерами. Вместе с вами открыла ресторан «Лист».','Restores historic interiors. You opened the Leaf restaurant together.')],
  concert:[t('Зал «Фабрика»','Factory Hall'),t('Проект','Project'),t('Ткацкая фабрика стала камерным залом на 300 мест. Музыканты играют без усилителей.','A former textile mill became a 300-seat chamber hall for unamplified performances.')],
  building:[t('Студия Forma','Forma Studio'),t('Компания','Company'),t('Архитектурное бюро. Заказчики ищут студию по её пространствам и команде.','An architecture practice discoverable through its spaces and team.')],
  leaf:[t('Ресторан «Лист»','Leaf restaurant'),t('Ваш проект','Your project'),t('Ваша команда открыла ресторан на берегу озера. Илья занимался светом, София — архитектурой.','Your team opened a lakeside restaurant. Ilya designed the lighting and Sofia the interior.')]
 }
 const jobs=[
  [t('Акустика зала','Hall acoustics'),t('Кто делал звук на «Фабрике» и через кого мы можем познакомиться?','Who designed the sound at Factory Hall, and who can introduce us?'),'mike',t('Михаил специализируется на акустике залов. Ваш знакомый Илья тоже работал над «Фабрикой». Спросите у него, чем занимался Михаил.','Michael specialises in concert hall acoustics. Ilya also worked on Factory Hall. Ask him about Michael’s contribution.')],
  [t('Архитектура','Architecture'),t('Как найти архитектора из Forma с опытом работы на старых фабриках?','How can I meet an architect at Forma who has worked on old factories?'),'anna',t('Анна работала над залом в здании бывшей фабрики. С Софией, архитектором вашего ресторана, её связывает студия Forma.','Anna worked on a venue in a former mill. Sofia, the architect of your restaurant, shares a connection with Anna through Forma.')],
  [t('Дизайн','Design'),t('Кто создаёт указатели для зрителей и знаком с командой «Фабрики»?','Who designs signs for visitors and has worked with the Factory Hall team?'),'eva',t('Ева занимается навигацией в общественных пространствах. Вы можете уточнить у Ильи, работали ли они вместе на «Фабрике».','Eva specialises in wayfinding in public spaces. Ask Ilya if they worked together on Factory Hall.')]
 ] as const
 const faq=[
  [t('Что такое социальный граф?','What is a social graph?'),t('Это карта связей. В Social Chain у человека, компании и проекта есть своя карточка. Общий проект связывает участников и помогает проследить путь от знакомого человека до нужного специалиста.','A map of connections. People, companies and projects each have a profile. Shared work links participants and can lead you from a familiar face to a new specialist.')],
  [t('Можно ли доверять записям?','Can I trust the records?'),t('Участники сами описывают свой опыт. Блокчейн фиксирует публикацию, а достоверность сведений оцениваете вы. Общий проект даёт повод спросить о вкладе человека. Он сам по себе не доказывает личного знакомства.','Participants describe their own experience. The blockchain records the publication. You decide what to trust. A shared project gives you a lead, but does not prove a personal acquaintance.')],
  [t('Зачем здесь блокчейн?','Why a blockchain?'),t('Цель SC — дать независимым участникам возможность совместно хранить публичные записи. Если один поисковик закроется, другие смогут построить свой индекс на сохранённых данных. Для этого нужны участники, которые продолжают хранить историю.','SC aims to let independent participants maintain public records together. If one search engine shuts down, others can index the retained data as long as participants continue to store the history.')],
  [t('Что делать с проектами под NDA?','What about confidential projects?'),t('Публикация добровольна. Закрытые работы можно целиком оставить за пределами графа. Стоит делиться только тем, что разрешено раскрывать публично.','Sharing is voluntary. Leave confidential work out of the graph entirely. Only publish details you are free to disclose.')],
  [t('Зачем платить за публикацию?','Why spend resources on publishing?'),t('Вычислительная работа увеличивает цену массовых публикаций. Её можно выполнить самостоятельно или заказать за комиссию. С ростом сложности обновлять записи станет дороже. Рекламный спам всё равно возможен, и каждый поисковик сможет выбирать собственные фильтры.','Computational work raises the cost of bulk posting. You can do it yourself or pay an operator. As difficulty increases, updates also get more expensive. Advertising is still possible, and search services can set their own filters.')],
  [t('Можно ли уже добавить свой проект?','Can I add a project yet?'),t('Сейчас здесь можно изучить концепцию на вымышленных примерах. Демонстрация работает в браузере. Она не создаёт публичных записей и не отправляет запросы в блокчейн.','Explore the concept through fictional examples. The demo runs in your browser. It creates no public records and sends no blockchain requests.')]
 ]
 return {nodes, jobs, faq}
}
export type Id=keyof ReturnType<typeof content>['nodes']
export const edges: [Id,Id][]=[
 ['anna','concert'],['mike','concert'],['eva','concert'],['ilya','concert'],['leo','concert'],
 ['anna','building'],['sofia','building'],['eva','building'],['sofia','leaf'],['ilya','leaf']
]
