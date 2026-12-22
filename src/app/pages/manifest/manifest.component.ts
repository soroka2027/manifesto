import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';

interface ManifestStep {
  id: number;
  titleUk: string;
  titleEn: string;
  fullTitleUk: string;
  fullTitleEn: string;
  bodyUk: string[];
  bodyEn: string[];
}

@Component({
  selector: 'app-manifest',
  standalone: true,
  imports: [CommonModule, SidebarComponent],
  templateUrl: './manifest.component.html',
  styleUrls: ['./manifest.component.scss']
})
export class ManifestComponent {
  currentLang: 'uk' | 'en' = 'uk';
  openStep: number | null = null;
  completed = new Set<number>();
  finalOpen = false;

  steps: ManifestStep[] = [
    {
      id: 1,
      titleUk: 'Аполітичність',
      titleEn: 'Apoliticalness',
      fullTitleUk: 'Демократія проти аполітичності: точка зіткнення, з якої народжується громадянин',
      fullTitleEn: 'Democracy versus apoliticalness: the collision point where a citizen is born',
      bodyUk: [
        'Сьогодні майже не лишилося людей, які вірять, що чиновники про них піклуються. «Крадуть», «наживаються на війні», «довіри нуль» — це вже спільна мова. Але поруч із цим болем живе інша біда: багато хто досі не розуміє, що таке справжня демократія.',
        'У нашій голові «влада» часто звучить як бруд. Хотіти влади — нібито означає продати совість. Тому чесна людина обирає зручне: «краще я житиму скромно, але залишуся порядною». Податки сплачуємо як десятину: віддав і забув.',
        'Але між демократією і аполітичністю є смертельний конфлікт.',
        'Демократія — це влада народу. Аполітичність — добровільна відмова народу від своєї влади.',
        'Коли людина каже «я поза політикою, бо не хочу бруднитися», вона викидає ключ від власного дому. Бюджет і влада не терплять порожнечі. Щойно порядні люди відвертаються від контролю, до каси стають ті, у кого немає гальм. Так народжується безкарна топ-корупція. А слабка зсередини держава завжди стає мішенню для зовнішнього агресора.',
        'Еліти ніде не дарували чесність добровільно. Їх змушували знизу: у Південній Кореї мирний тиск суспільства зламав кланову систему; у Польщі «Солідарність» перестала грати за правилами брехливої системи; в Італії («Чисті руки») громадяни й журналісти підтримували слідчих, доки монополія хабарників не тріснула.',
        'Нам не буде легко. Але навколо вже є ті, хто не змирився: воїни, волонтери, медики, журналісти, антикорупційні інституції, небайдужі громадяни.',
        'Хотіти влади в демократії — не означає хотіти красти. Це означає сказати: «Я плачу податки. Це мої гроші і моя земля. Я контролюватиму кожного, хто ними розпоряджається».'
      ],
      bodyEn: [
        'Today almost no one believes officials care about them. “They steal,” “they profit from war,” “zero trust” is a shared language. Beside that pain lives another problem: many still do not understand real democracy.',
        'In our minds “power” often sounds dirty. Wanting power seems to mean selling one’s conscience. So an honest person chooses comfort: better a modest life with integrity. Taxes are paid like a tithe — give and forget.',
        'But between democracy and apoliticalness there is a deadly conflict.',
        'Democracy is the power of the people. Apoliticalness is the people’s voluntary refusal of their power.',
        'When someone says “I stay out of politics so I stay clean,” they throw away the key to their own house. Budgets and power do not tolerate a vacuum. When decent people turn away from oversight, those without brakes take the till. That is how top corruption becomes unpunished. And a state weakened from within always becomes a target for external aggression.',
        'Elites never gift honesty. They are forced from below: South Korea, Poland’s Solidarity, Italy’s Clean Hands — citizens and journalists made accountability possible.',
        'It will not be easy. But many already refuse to surrender: soldiers, volunteers, doctors, journalists, anti-corruption institutions, engaged citizens.',
        'Wanting power in a democracy does not mean wanting to steal. It means saying: “I pay taxes. This is my money and my land. I will oversee those who manage them.”'
      ]
    },
    {
      id: 2,
      titleUk: 'Війна',
      titleEn: 'War',
      fullTitleUk: 'Війна: ціна нашої безконтрольності та життя між двома стінками',
      fullTitleEn: 'War: the price of our lack of control and life between two walls',
      bodyUk: [
        'Добігає кінця п’ятий рік війни. Розпочалася 1763-тя доба широкомасштабної збройної агресії російської федерації проти України.',
        'Для мене, жительки сходу, це життя між двома стінками: укриття, обстріли, страх за тих, кого любиш більше за себе. Люди лишаються і гинуть не лише через героїзм — часто через відсутність житла, роботи, грошей на оренду, сил виїхати.',
        'Тим, хто дивиться на політику здалеку, вона може здаватися «грою». Для мільйонів українців вона стала питанням життя і смерті. Зовнішній агресор — головний винуватець цієї війни. Але ціну підвищила також внутрішня безвідповідальність тих, кому в 2019-му вручили майже всю повноту влади без належного контролю.',
        'Ми заплатили за сліпу довіру надто дорого: непідготовленість і трагедія Півдня; мільйони зламаних доль біженців і переселенців; прірва між тими, хто тримає країну, і тими, хто наживається на біді; державний обов’язок, підмінений картинкою.',
        'Нам роками обіцяють кінець війни «за тижні» чи «до кінця року». Порожні строки виснажують гірше за важкі новини. Гарантованої дати немає.',
        'Тому питання інше: як жити і діяти без ілюзій. Не чекати миру «на тарілці». Не дозволяти корупціонерам уникати відповідальності. Дивитися в обличчя внутрішньому ворогу — топ-корупції — не замість зовнішнього, а щоб країна могла воювати і відновлюватися.'
      ],
      bodyEn: [
        'The fifth year of the war is ending. Day 1763 of the full-scale armed aggression of the russian federation against Ukraine has begun.',
        'For me, a resident of the east, this is life between two walls: shelters, shelling, fear for those you love more than yourself. People stay and die not only out of heroism — often because they have no housing, work, rent money, or strength to leave.',
        'From a safe distance politics can look like a “game.” For millions of Ukrainians it became a matter of life and death. The external aggressor is the main culprit of this war. But the price was raised by internal irresponsibility of those who in 2019 received almost total power without proper oversight.',
        'We paid too high a price for blind trust: the unpreparedness and tragedy of the South; millions of broken lives of refugees and displaced people; the gulf between those who hold the country and those who profit from disaster; a state duty replaced by a television picture.',
        'For years we have been promised the war will end “in weeks” or “by year-end.” Empty deadlines exhaust more than hard news. There is no guaranteed date.',
        'So the real question is how to live and act without illusions. Not wait for peace on a platter. Not let corrupt actors escape responsibility. Face the internal enemy — top corruption — not instead of the external one, but so the country can fight and recover.'
      ]
    },
    {
      id: 3,
      titleUk: 'Топ-корупція',
      titleEn: 'Top corruption',
      fullTitleUk: 'Топ-корупція: як наша сліпа довіра перетворилася на їхній бронежилет',
      fullTitleEn: 'Top corruption: how our blind trust became their body armor',
      bodyUk: [
        'Перша реакція на масштаби скандалів під час війни — опустити руки: «Я маленька людина, добре, що осторонь».',
        'Зупинись. Кому вигідна ця думка? Корупціонерам. Твоє «я не лізу» — не порятунок. Це їхній бронежилет.',
        'У 2019-му мільйони українців віддали карт-бланш «новим обличчям». В умовах воєнного стану частина верхівки сприйняла відсутність електорального контролю як індульгенцію.',
        'До чого це призвело: схеми навколо державних грошей і монополій, які розслідують незалежні органи; зловживання навіть там, де йдеться про забезпечення армії; кругова порука, ручні призначення, гальмування справ, втечі фігурантів; саботаж антикорупційних кроків, від яких залежить довіра партнерів і підтримка держави.',
        'Але корупційна система не всесильна. Вона тримається лише на ілюзії безальтернативності, інформаційному шумі та нашій пасивності.',
        'У країні вже є опір:',
        'Незалежні журналісти-розслідувачі, які витягують на світло кожну вкрадену гривню — від закупівель Міноборони до схем в енергетиці й на фортифікаціях.',
        'Незалежні антикорупційні органи (НАБУ, САП, ВАКС), які вибороло громадянське суспільство після Революції Гідності і врятувало своїм виходом на вулицю влітку 2025 року, коли влада спробувала обмежити їхню незалежність. Саме завдяки ним учорашні «недоторканні» отримують підозри і стають перед судом.',
        'Громадські активісти, правозахисники, волонтери та свідомі військові, які не дають зам’яти жоден скандал і перетворюють суспільний запит на реальний інституційний тиск.',
        'Топ-корупція боїться лише одного — світла і твоєї уваги. Коли мільйони людей перестають робити вигляд, що «нічого не бачать», і підтримують викривачів, підписують петиції, вимагають звітності від депутатів і місцевої влади — бронежилет безкарності тріскає.'
      ],
      bodyEn: [
        'The first reaction to wartime scandals is to give up: “I am a small person; better stay aside.”',
        'Stop. Who benefits from that thought? Corrupt actors. Your “I don’t get involved” is not safety. It is their body armor.',
        'In 2019 millions of Ukrainians gave a blank check to “new faces.” Under martial law, part of the elite treated the absence of electoral control as an indulgence.',
        'The result: schemes around public money and monopolies investigated by independent bodies; abuse even where army supply is concerned; mutual cover, hand-picked appointments, stalled cases, fleeing suspects; sabotage of anti-corruption steps on which partners’ trust and state support depend.',
        'But the corruption system is not all-powerful. It holds only on the illusion of no alternative, information noise, and our passivity.',
        'Resistance already exists:',
        'Independent investigative journalists who bring every stolen hryvnia to light — from defense procurement to energy and fortification schemes.',
        'Independent anti-corruption bodies (NABU, SAPO, HACC), won by civil society after the Revolution of Dignity and defended in the streets in summer 2025 when authorities tried to limit their independence. Thanks to them, yesterday’s “untouchables” face suspicion and court.',
        'Activists, human-rights defenders, volunteers and conscious service members who refuse to let any scandal be buried and turn public demand into institutional pressure.',
        'Top corruption fears only light and your attention. When millions stop pretending they “see nothing,” support whistleblowers, sign petitions, and demand accountability from MPs and local authorities — the armor of impunity cracks.'
      ]
    },
    {
      id: 4,
      titleUk: 'Терапія',
      titleEn: 'Therapy',
      fullTitleUk: 'Терапія: від особистого «гарячого стільця» до колективного дорослішання',
      fullTitleEn: 'Therapy: from the personal “hot seat” to collective growing up',
      bodyUk: [
        'Коли бачиш прірву між жертовністю фронту і цинізмом тилових схем, накочує біль, гнів і безсилля. Психіка хоче або сховатися, або нескінченно себе звинувачувати. І те, і те нас ослаблює. Щоб вистояти, потрібна чесна зустріч із реальністю — така, що перетворює руйнівний біль на спокійну, тверду силу.',
        'Я — професійна викладачка вищої школи, кандидатка соціологічних наук, доцентка. Освіта, професія і сім років у гештальт-терапії сформували мій спосіб бачити світ.',
        'Довго моїм внутрішнім принципом була думка Ентоні Ґідденса: соціологія радше набридає, ніж штовхає на барикади. Я вважала: барикади змінюють акторів, а не суть гри «правлячі — підлеглі». Це давало спокій — і виправдовувало аполітичність.',
        'Доки ця позиція не стала небезпечною. Бо навіть точне розуміння структури може перетворитися на дозвіл мовчати. А мовчання має ціну — дуже конкретну.',
        'Тому сьогодні я сідаю на «гарячий стілець».',
        'У груповій гештальт-терапії це формат, коли одна людина працює зі своєю темою тут-і-тепер. Група присутня, спостерігає і відчуває. Навпроти — порожній стілець: на нього умовно садять людину, ситуацію або частину себе, з якою треба зустрітися. Мета — не сховатися в аналіз, а прожити правду: що я насправді відчуваю і що має бути завершеним.',
        'Сьогодні група — ви, хто читає ці рядки. На порожньому стільці — ті, кому в 2019-му ми віддали монопольну владу.',
        'У 2019-му я віддала свій голос за обіцянку безкомпромісної боротьби з корупцією. Я хотіла справедливості, як і мільйони. Я не збираюся роками карати себе за той вибір: помилка виборця — не довічне тавро, а урок дорослішання. Сьогодні я забираю свою сліпу довіру назад.',
        'Ви отримали президентство, монокоаліцію, простір для дій. Війна і воєнний стан стали також щитом від підзвітності. Я бачу не те, за що голосувала: схеми, які розслідують антикорупційні органи; розрив між мінімальними виплатами і розкішшю окремих «своїх»; гальмування рішень, від яких залежить підтримка країни. Зовнішній ворог — відкритий. Найбільше ранить, коли підводять ті, хто прийшов як «свій».',
        'Тепер — до групи.',
        'Ми не приречені. Правило просте: відділити, що не контролюємо, від того, що контролюємо. Ми не зупиняємо агресора одним текстом. Але ми контролюємо, чи лишаємося ображеними спостерігачами, чи стаємо співвласниками держави.',
        'Цей маніфест — не заклик руйнувати країну і не заклик на сліпі барикади. Це відмова від аполітичності як способу жити під час екзистенційної загрози.',
        'Я обираю бачити. Називати речі своїми іменами. Не захищати зручні ілюзії. Я обираю бути співвласницею цієї країни, а не лише її мешканкою.',
        'Незавершений гештальт проговорено. М’яч на твоєму боці. Щойно ми приймаємо рішення стати співвласниками своєї держави, постає головне практичне запитання: як навчитися володарювати по-справжньому?'
      ],
      bodyEn: [
        'When you see the gulf between the sacrifice at the front and the cynicism of rear-area schemes, pain, anger and helplessness rise. The psyche wants either to hide or to blame itself endlessly. Both weaken us. To stand, we need an honest encounter with reality — one that turns destructive pain into calm, firm strength.',
        'I am a university lecturer, Candidate of Sociological Sciences, associate professor. Education, profession and seven years in Gestalt therapy shaped how I see the world.',
        'For a long time my inner principle was Anthony Giddens’s thought: sociology is more likely to bore than to drive people to the barricades. I believed barricades change the actors, not the structure of “rulers and ruled.” That gave calm — and justified apoliticalness.',
        'Until that position became dangerous. Even an accurate understanding of structure can turn into permission to stay silent. And silence has a price — a very concrete one.',
        'So today I sit on the “hot seat.”',
        'In group Gestalt therapy this is a format where one person works with their theme here-and-now. The group is present, observes and feels. Opposite stands an empty chair: on it one provisionally places a person, a situation, or a part of oneself that must be met. The goal is not to hide in analysis, but to live the truth: what I actually feel and what needs completion.',
        'Today the group is you who read these lines. On the empty chair are those to whom in 2019 we gave monopolized power.',
        'In 2019 I gave my vote for the promise of uncompromising struggle against corruption. I wanted justice, like millions. I will not punish myself for years for that choice: a voter’s mistake is not a life sentence, but a lesson in growing up. Today I take my blind trust back.',
        'You received the presidency, a mono-coalition, room to act. War and martial law also became a shield from accountability. I see not what I voted for: schemes investigated by anti-corruption bodies; the gap between minimal payments and the luxury of some of “our own”; stalled decisions on which the country’s support depends. The external enemy is open. What hurts most is when those who came as “ours” let us down.',
        'Now — to the group.',
        'We are not doomed. The rule is simple: separate what we do not control from what we do. We do not stop the aggressor with one text. But we do control whether we remain offended observers or become co-owners of the state.',
        'This manifesto is not a call to destroy the country and not a call to blind barricades. It is a refusal of apoliticalness as a way to live under existential threat.',
        'I choose to see. To call things by their names. Not to protect convenient illusions. I choose to be a co-owner of this country, not only its resident.',
        'The unfinished Gestalt has been spoken. The ball is on your side. Once we decide to become co-owners of our state, the main practical question arises: how do we learn to govern for real?'
      ]
    },
    {
      id: 5,
      titleUk: 'Освічена демократія',
      titleEn: 'Educated democracy',
      fullTitleUk: 'Освічена демократія: як навчитися володарювати і не передати цю війну у спадок дітям',
      fullTitleEn: 'Educated democracy: how to learn to govern and not pass this war on to our children',
      bodyUk: [
        'Успішні демократії відрізняються не «кращими людьми при владі», а звичкою громадян контролювати владу.',
        'Працюють різні моделі: відкритість документів і витрат; сильні місцеві бюджети і публічний аудит; незалежні розслідування і суди; цифрові закупівлі; освіта, яка з дитинства вчить: спільне майно — це наші гроші.',
        'В Україні формально вже є важливі інструменти: Prozorro, декларації, петиції, незалежні антикорупційні органи. Проблема не в повній відсутності інструментів. Проблема в тому, що ми слабо тримаємо їх у руках — особливо коли воєнний стан стає зручним аргументом урізати підзвітність.',
        'Перехід має три опори:',
        '1. Повернення балансу влади — реальний поділ гілок, чесні конкурси на ключові посади, невідворотність покарання за топ-корупцію.',
        '2. Контроль грошей ближче до громад — відкриті сесії, слухання, аудит відбудови, захист викривачів.',
        '3. Освічена демократія з дитинства — не замість сильної української школи, а разом із нею: як влаштована держава, звідки гроші в бюджеті, як законно контролювати посадовця.',
        'Краса демократії — не подарунок. Це щоденна звичка.',
        'Що можна робити вже зараз: перевіряти факти і читати різні джерела; підтримувати незалежну журналістику та антикорупційні інституції; цікавитися місцевим бюджетом; говорити з дітьми про спільне майно і відповідальність; не віддавати голос «наосліп».',
        'Саме ми — покоління, яке може закласти цей фундамент. Щоб подвиги захисників не були марними. І щоб нашим дітям не довелося знову платити за чужу безконтрольність війною.'
      ],
      bodyEn: [
        'Successful democracies differ not by “better people in power,” but by citizens’ habit of controlling power.',
        'Different models work: open documents and spending; strong local budgets and public audit; independent investigations and courts; digital procurement; education that teaches from childhood that common property is our money.',
        'Ukraine already has important tools on paper: Prozorro, asset declarations, petitions, independent anti-corruption bodies. The problem is not total absence of tools. The problem is that we hold them weakly — especially when martial law becomes a convenient argument to cut accountability.',
        'The transition rests on three pillars:',
        '1. Restore the balance of power — real separation of branches, honest competitions for key posts, inevitable punishment for top corruption.',
        '2. Bring money control closer to communities — open sessions, hearings, reconstruction audit, protection of whistleblowers.',
        '3. Educated democracy from childhood — not instead of a strong Ukrainian school, but with it: how the state works, where budget money comes from, how to lawfully oversee any official.',
        'The beauty of democracy is not a gift. It is a daily habit.',
        'What you can do now: check facts and read varied sources; support independent journalism and anti-corruption institutions; follow the local budget; talk with children about common property and responsibility; never vote blindly again.',
        'We are the generation that can lay this foundation — so defenders’ sacrifices are not in vain, and our children do not again pay for others’ lack of control with war.'
      ]
    }
  ];

  finalParagraphsUk: string[] = [
    'Маніфест: Війна як наслідок аполітичності',
    'Присвячується тим, хто тримає небо і землю України на фронті, та цивільним, які щодня платять найвищу ціну в цій війні. Головне, щоб подвиги і самопожертва українців не були марними.',
    'Я цивільна громадянка. Підтримую Сили оборони України і політику супротиву агресору в будь-яких його намаганнях знищувати українців і українську державу в її міжнародно визнаних кордонах. Критика внутрішньої безконтрольності для мене — не «гра проти країни», а захист її здатності вистояти.',
    '1. Демократія проти аполітичності: точка зіткнення, з якої народжується громадянин',
    'Сьогодні майже не лишилося людей, які вірять, що чиновники про них піклуються. «Крадуть», «наживаються на війні», «довіри нуль» — це вже спільна мова. Але поруч із цим болем живе інша біда: багато хто досі не розуміє, що таке справжня демократія.',
    'У нашій голові «влада» часто звучить як бруд. Хотіти влади — нібито означає продати совість. Тому чесна людина обирає зручне: «краще я житиму скромно, але залишуся порядною». Податки сплачуємо як десятину: віддав і забув.',
    'Але між демократією і аполітичністю є смертельний конфлікт.',
    'Демократія — це влада народу. Аполітичність — добровільна відмова народу від своєї влади.',
    'Коли людина каже «я поза політикою, бо не хочу бруднитися», вона викидає ключ від власного дому. Бюджет і влада не терплять порожнечі. Щойно порядні люди відвертаються від контролю, до каси стають ті, у кого немає гальм. Так народжується безкарна топ-корупція. А слабка зсередини держава завжди стає мішенню для зовнішнього агресора.',
    'Еліти ніде не дарували чесність добровільно. Їх змушували знизу: у Південній Кореї мирний тиск суспільства зламав кланову систему; у Польщі «Солідарність» перестала грати за правилами брехливої системи; в Італії («Чисті руки») громадяни й журналісти підтримували слідчих, доки монополія хабарників не тріснула.',
    'Нам не буде легко. Але навколо вже є ті, хто не змирився: воїни, волонтери, медики, журналісти, антикорупційні інституції, небайдужі громадяни.',
    'Хотіти влади в демократії — не означає хотіти красти. Це означає сказати: «Я плачу податки. Це мої гроші і моя земля. Я контролюватиму кожного, хто ними розпоряджається».',
    '2. Війна: ціна нашої безконтрольності та життя між двома стінками',
    'Добігає кінця п’ятий рік війни. Розпочалася 1763-тя доба широкомасштабної збройної агресії російської федерації проти України.',
    'Для мене, жительки сходу, це життя між двома стінками: укриття, обстріли, страх за тих, кого любиш більше за себе. Люди лишаються і гинуть не лише через героїзм — часто через відсутність житла, роботи, грошей на оренду, сил виїхати.',
    'Тим, хто дивиться на політику здалеку, вона може здаватися «грою». Для мільйонів українців вона стала питанням життя і смерті. Зовнішній агресор — головний винуватець цієї війни. Але ціну підвищила також внутрішня безвідповідальність тих, кому в 2019-му вручили майже всю повноту влади без належного контролю.',
    'Ми заплатили за сліпу довіру надто дорого: непідготовленість і трагедія Півдня; мільйони зламаних доль біженців і переселенців; прірва між тими, хто тримає країну, і тими, хто наживається на біді; державний обов’язок, підмінений картинкою.',
    'Нам роками обіцяють кінець війни «за тижні» чи «до кінця року». Порожні строки виснажують гірше за важкі новини. Гарантованої дати немає.',
    'Тому питання інше: як жити і діяти без ілюзій. Не чекати миру «на тарілці». Не дозволяти корупціонерам уникати відповідальності. Дивитися в обличчя внутрішньому ворогу — топ-корупції — не замість зовнішнього, а щоб країна могла воювати і відновлюватися.',
    '3. Топ-корупція: як наша сліпа довіра перетворилася на їхній бронежилет',
    'Перша реакція на масштаби скандалів під час війни — опустити руки: «Я маленька людина, добре, що осторонь».',
    'Зупинись. Кому вигідна ця думка? Корупціонерам. Твоє «я не лізу» — не порятунок. Це їхній бронежилет.',
    'У 2019-му мільйони українців віддали карт-бланш «новим обличчям». В умовах воєнного стану частина верхівки сприйняла відсутність електорального контролю як індульгенцію.',
    'До чого це призвело: схеми навколо державних грошей і монополій, які розслідують незалежні органи; зловживання навіть там, де йдеться про забезпечення армії; кругова порука, ручні призначення, гальмування справ, втечі фігурантів; саботаж антикорупційних кроків, від яких залежить довіра партнерів і підтримка держави.',
    'Але корупційна система не всесильна. Вона тримається лише на ілюзії безальтернативності, інформаційному шумі та нашій пасивності.',
    'У країні вже є опір:',
    'Незалежні журналісти-розслідувачі, які витягують на світло кожну вкрадену гривню — від закупівель Міноборони до схем в енергетиці й на фортифікаціях.',
    'Незалежні антикорупційні органи (НАБУ, САП, ВАКС), які вибороло громадянське суспільство після Революції Гідності і врятувало своїм виходом на вулицю влітку 2025 року, коли влада спробувала обмежити їхню незалежність. Саме завдяки ним учорашні «недоторканні» отримують підозри і стають перед судом.',
    'Громадські активісти, правозахисники, волонтери та свідомі військові, які не дають зам’яти жоден скандал і перетворюють суспільний запит на реальний інституційний тиск.',
    'Топ-корупція боїться лише одного — світла і твоєї уваги. Коли мільйони людей перестають робити вигляд, що «нічого не бачать», і підтримують викривачів, підписують петиції, вимагають звітності від депутатів і місцевої влади — бронежилет безкарності тріскає.',
    '4. Терапія: від особистого «гарячого стільця» до колективного дорослішання',
    'Коли бачиш прірву між жертовністю фронту і цинізмом тилових схем, накочує біль, гнів і безсилля. Психіка хоче або сховатися, або нескінченно себе звинувачувати. І те, і те нас ослаблює. Щоб вистояти, потрібна чесна зустріч із реальністю — така, що перетворює руйнівний біль на спокійну, тверду силу.',
    'Я — професійна викладачка вищої школи, кандидатка соціологічних наук, доцентка. Освіта, професія і сім років у гештальт-терапії сформували мій спосіб бачити світ.',
    'Довго моїм внутрішнім принципом була думка Ентоні Ґідденса: соціологія радше набридає, ніж штовхає на барикади. Я вважала: барикади змінюють акторів, а не суть гри «правлячі — підлеглі». Це давало спокій — і виправдовувало аполітичність.',
    'Доки ця позиція не стала небезпечною. Бо навіть точне розуміння структури може перетворитися на дозвіл мовчати. А мовчання має ціну — дуже конкретну.',
    'Тому сьогодні я сідаю на «гарячий стілець».',
    'У груповій гештальт-терапії це формат, коли одна людина працює зі своєю темою тут-і-тепер. Група присутня, спостерігає і відчуває. Навпроти — порожній стілець: на нього умовно садять людину, ситуацію або частину себе, з якою треба зустрітися. Мета — не сховатися в аналіз, а прожити правду: що я насправді відчуваю і що має бути завершеним.',
    'Сьогодні група — ви, хто читає ці рядки. На порожньому стільці — ті, кому в 2019-му ми віддали монопольну владу.',
    'У 2019-му я віддала свій голос за обіцянку безкомпромісної боротьби з корупцією. Я хотіла справедливості, як і мільйони. Я не збираюся роками карати себе за той вибір: помилка виборця — не довічне тавро, а урок дорослішання. Сьогодні я забираю свою сліпу довіру назад.',
    'Ви отримали президентство, монокоаліцію, простір для дій. Війна і воєнний стан стали також щитом від підзвітності. Я бачу не те, за що голосувала: схеми, які розслідують антикорупційні органи; розрив між мінімальними виплатами і розкішшю окремих «своїх»; гальмування рішень, від яких залежить підтримка країни. Зовнішній ворог — відкритий. Найбільше ранить, коли підводять ті, хто прийшов як «свій».',
    'Тепер — до групи.',
    'Ми не приречені. Правило просте: відділити, що не контролюємо, від того, що контролюємо. Ми не зупиняємо агресора одним текстом. Але ми контролюємо, чи лишаємося ображеними спостерігачами, чи стаємо співвласниками держави.',
    'Цей маніфест — не заклик руйнувати країну і не заклик на сліпі барикади. Це відмова від аполітичності як способу жити під час екзистенційної загрози.',
    'Я обираю бачити. Називати речі своїми іменами. Не захищати зручні ілюзії. Я обираю бути співвласницею цієї країни, а не лише її мешканкою.',
    'Незавершений гештальт проговорено. М’яч на твоєму боці. Щойно ми приймаємо рішення стати співвласниками своєї держави, постає головне практичне запитання: як навчитися володарювати по-справжньому?',
    '5. Освічена демократія: як навчитися володарювати і не передати цю війну у спадок дітям',
    'Успішні демократії відрізняються не «кращими людьми при владі», а звичкою громадян контролювати владу.',
    'Працюють різні моделі: відкритість документів і витрат; сильні місцеві бюджети і публічний аудит; незалежні розслідування і суди; цифрові закупівлі; освіта, яка з дитинства вчить: спільне майно — це наші гроші.',
    'В Україні формально вже є важливі інструменти: Prozorro, декларації, петиції, незалежні антикорупційні органи. Проблема не в повній відсутності інструментів. Проблема в тому, що ми слабо тримаємо їх у руках — особливо коли воєнний стан стає зручним аргументом урізати підзвітність.',
    'Перехід має три опори:',
    '1. Повернення балансу влади — реальний поділ гілок, чесні конкурси на ключові посади, невідворотність покарання за топ-корупцію.',
    '2. Контроль грошей ближче до громад — відкриті сесії, слухання, аудит відбудови, захист викривачів.',
    '3. Освічена демократія з дитинства — не замість сильної української школи, а разом із нею: як влаштована держава, звідки гроші в бюджеті, як законно контролювати посадовця.',
    'Краса демократії — не подарунок. Це щоденна звичка.',
    'Що можна робити вже зараз: перевіряти факти і читати різні джерела; підтримувати незалежну журналістику та антикорупційні інституції; цікавитися місцевим бюджетом; говорити з дітьми про спільне майно і відповідальність; не віддавати голос «наосліп».',
    'Саме ми — покоління, яке може закласти цей фундамент. Щоб подвиги захисників не були марними. І щоб нашим дітям не довелося знову платити за чужу безконтрольність війною.'
  ];

  finalParagraphsEn: string[] = [
    'Manifesto: War as a Consequence of Apoliticalness',
    'Dedicated to those who hold Ukraine’s sky and land at the front, and to civilians who pay the highest price every day. Above all, may Ukrainian sacrifice not be in vain.',
    'I am a civilian citizen. I support the Armed Forces of Ukraine and resistance to the aggressor in any attempt to destroy Ukrainians and the Ukrainian state within its internationally recognized borders. Criticism of internal lack of control is not “acting against the country” — it is defense of the country’s ability to stand.',
    '1. Democracy versus apoliticalness',
    'Democracy is the power of the people. Apoliticalness is the people’s voluntary refusal of their power.',
    'When decent people turn away from oversight, those without brakes take the public till. Top corruption grows. A state weakened from within becomes a target for external aggression.',
    'Elites do not gift honesty. Citizens force it — as in South Korea, Poland, Italy. Wanting power in a democracy means overseeing those who manage shared money and shared land.',
    '2. War: the price of no control',
    'Russia is the main culprit of this war. Blind trust and missing civic control raised the price: the tragedy of the South; millions displaced; the gulf between those who hold the country and those who profit from disaster.',
    'Empty promises of a quick end exhaust people. Live and act without illusions — and do not let corrupt actors escape responsibility.',
    '3. Top corruption: silence as body armor',
    '“I don’t get involved” is not safety. It is the corrupt actors’ armor.',
    'The system is not all-powerful. It holds on noise, the illusion of no alternative, and passivity. Journalists, NABU, SAPO, HACC, activists and volunteers already resist. Attention cracks impunity.',
    '4. Therapy: from the personal “hot seat” to collective growing up',
    'When you see the gulf between the sacrifice at the front and the cynicism of rear-area schemes, pain, anger and helplessness rise. The psyche wants either to hide or to blame itself endlessly. Both weaken us.',
    'I am a university lecturer, Candidate of Sociological Sciences, associate professor. Education, profession and seven years in Gestalt therapy shaped how I see the world.',
    'For a long time my inner principle was Anthony Giddens’s thought: sociology is more likely to bore than to drive people to the barricades. Until that position became dangerous — silence has a price.',
    'So today I sit on the “hot seat.” The group is you who read these lines. On the empty chair are those to whom in 2019 we gave monopolized power.',
    'I gave my vote for the promise of uncompromising struggle against corruption. Today I take my blind trust back.',
    'This manifesto is not a call to destroy the country and not a call to blind barricades. It is a refusal of apoliticalness under existential threat.',
    'I choose to see. To call things by their names. Not to protect convenient illusions. I choose to be a co-owner of this country, not only its resident.',
    'The unfinished Gestalt has been spoken. The ball is on your side.',
    '5. Educated democracy',
    'Successful democracies rest on citizens’ habit of control. Ukraine already has tools — hold them. Three pillars: balance of power; community money control; democratic education from childhood.',
    'Act now: check facts; support independent journalism and anti-corruption bodies; follow local budgets; teach children about shared property; never vote blindly.',
    'So defenders’ sacrifices are not in vain — and children do not again pay for others’ lack of control with war.'
  ];

  switchLang(lang: 'uk' | 'en') {
    this.currentLang = lang;
  }

  get pageTitle() {
    return this.currentLang === 'uk' ? 'Маніфест' : 'Manifesto';
  }

  get manifestoTitle() {
    return this.currentLang === 'uk'
      ? 'Війна як наслідок аполітичності'
      : 'War as a Consequence of Apoliticalness';
  }

  get guidePhrase() {
    return this.currentLang === 'uk'
      ? 'Фінальний текст Маніфесту — це узагальнення ключових ідей, розгорнутих у п’яти взаємопов’язаних частинах.'
      : 'The final Manifesto text is a synthesis of key ideas developed across five interconnected parts.';
  }

  get stepsIntro() {
    return this.currentLang === 'uk'
      ? '5 кроків, які передували створенню Маніфесту:'
      : '5 steps that preceded the Manifesto:';
  }

  get finalLinkLabel() {
    return this.currentLang === 'uk' ? 'Фінальний текст Маніфесту' : 'Final Manifesto text';
  }

  get allStepsDone(): boolean {
    return [1, 2, 3, 4, 5].every((id) => this.completed.has(id));
  }

  get currentStep(): ManifestStep | null {
    return this.steps.find((s) => s.id === this.openStep) ?? null;
  }

  get stepBodies(): string[] {
    const s = this.currentStep;
    if (!s) return [];
    return this.currentLang === 'uk' ? s.bodyUk : s.bodyEn;
  }

  get finalBodies(): string[] {
    return this.currentLang === 'uk' ? this.finalParagraphsUk : this.finalParagraphsEn;
  }

  roman(n: number): string {
    return ['I', 'II', 'III', 'IV', 'V'][n - 1] || String(n);
  }

  getStepFullTitle(step: ManifestStep): string {
    return this.currentLang === 'uk' ? step.fullTitleUk : step.fullTitleEn;
  }

  stepLabel(step: ManifestStep): string {
    const r = this.roman(step.id);
    const t = this.currentLang === 'uk' ? step.titleUk : step.titleEn;
    return this.currentLang === 'uk' ? `Крок ${r}. ${t}` : `Step ${r}. ${t}`;
  }

  openSheet(stepId: number) {
    this.openStep = stepId;
    this.completed.add(stepId);
    this.finalOpen = false;
  }

  closeSheet() {
    this.openStep = null;
  }

  openFinal() {
    this.finalOpen = true;
    this.openStep = null;
  }

  closeFinal() {
    this.finalOpen = false;
  }

  goNextFromSheet() {
    if (this.openStep == null) return;
    const next = this.openStep + 1;
    if (next <= 5) {
      this.openSheet(next);
    } else {
      this.closeSheet();
    }
  }

  onListenClick(event: Event, stepId: number) {
    event.stopPropagation();
  }
}
