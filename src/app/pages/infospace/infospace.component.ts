import { Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';

interface SourceItem {
  id: string;
  nameUk: string;
  nameEn: string;
  link: string;
  iconImg: string | null;
  iconText: string;
  iconBg: string;
  iconColor: string;
  preview1?: string;
  preview2?: string;
  /** Instagram-style slides in tip */
  slides?: string[];
  commentUk: string;
  commentEn: string;
  commentAfterUk?: string;
  commentAfterEn?: string;
  cardTitleUk: string;
  cardTitleEn: string;
}

@Component({
  selector: 'app-infospace',
  standalone: true,
  imports: [CommonModule, SidebarComponent],
  templateUrl: './infospace.component.html',
  styleUrls: ['./infospace.component.scss']
})
export class InfospaceComponent implements OnDestroy {
  @ViewChild('heroBlock') heroBlock?: ElementRef<HTMLElement>;
  currentLang: 'uk' | 'en' = 'uk';
  activeId: string | null = null;
  slideIndex = 0;
  tipTop = 0;
  tipLeft = 0;
  showDesktopTip = false;
  private hideTimer: ReturnType<typeof setTimeout> | null = null;
  private readonly hideDelayMs = 60_000;

  mottoUk =
    'Слухай багатьох, аналізуй, перевіряй факти, руйнуй шаблони: правда не боїться твоїх запитань, істина витримує будь-яку критику.';
  mottoEn =
    'Listen to many, analyze, check the facts, break the patterns: truth is not afraid of your questions; truth withstands any criticism.';

  sources: SourceItem[] = [
    {
      id: 'united24',
      nameUk: 'UNITED24',
      nameEn: 'UNITED24',
      link: 'https://u24app.gov.ua/s/6LNck_u2MM',
      iconImg: 'assets/sources/12-u24.jpg',
      iconText: 'U24',
      iconBg: '#0057b7',
      iconColor: '#ffd700',
      preview1: 'assets/sources/12-u24-preview1.jpg',
      cardTitleUk: 'UNITED24 — допомога ЗСУ напряму',
      cardTitleEn: 'UNITED24 — support for the Armed Forces, directly',
      commentUk:
        'Додаток UNITED24 — це швидкий і зручний спосіб підтримати захисників України без посередників. Кошти надходять напряму до підрозділів на передовій, тож тобі більше не потрібно шукати окремі збори чи непокоїтися щодо їхньої прозорості.',
      commentEn:
        'The UNITED24 app is a fast, convenient way to support Ukraine’s defenders without intermediaries. Funds go directly to units on the front line, so you no longer need to hunt for separate fundraisers or worry about their transparency.'
    },
    {
      id: 'bihus',
      nameUk: 'BIHUS Info',
      nameEn: 'BIHUS Info',
      link: 'https://youtube.com/@bihusinfo',
      iconImg: 'assets/sources/13-bihus_info.jpg',
      iconText: 'Б',
      iconBg: '#f5c518',
      iconColor: '#111111',
      preview1: 'assets/sources/13-bihus-preview1.jpg',
      cardTitleUk: 'Офіційний канал проєкту BIHUS.Info',
      cardTitleEn: 'Official channel of the BIHUS.Info project',
      commentUk:
        'Дякую, BIHUS Info!\n\nWahnsinn! Цей безкінечний як ця війна серіал про Зе-епоху - un genre trash-absurde-cringe-horreur.\n\nЗе-ельдорадо для Зе-обраних під Зе-парасолькою у Зе-раю.\nА народу - безкінечна війна і пенсія на місяць у 50 євро.\n\nУ Зе-соцліфті від безробітної Зе-красотулі до Зе-депутатки і Зе-світськоїлевиці.\nА народу - безкінечна війна і пенсія на місяць у 50 євро.',
      commentEn:
        'Thank you, BIHUS Info!\n\nWahnsinn! This endless-as-the-war series about the Ze-era — un genre trash-absurde-cringe-horreur.\n\nA Ze-eldorado for the Ze-chosen under the Ze-umbrella in Ze-paradise.\nAnd for the people — an endless war and a monthly pension of 50 euros.\n\nIn the Ze-social lift from an unemployed Ze-beauty to a Ze-MP and Ze-society lioness.\nAnd for the people — an endless war and a monthly pension of 50 euros.'
    },
    {
      id: 'kartonky',
      nameUk: 'Картонки',
      nameEn: 'Kartonky',
      link: 'https://kartonky.propellercrew.com/',
      iconImg: 'assets/source-kartonky-logo.svg',
      iconText: '',
      iconBg: '#111',
      iconColor: '#fff',
      preview1: 'assets/sources/1-kartonky-preview1.jpg',
      cardTitleUk: 'Картонки — голоси з площі',
      cardTitleEn: 'Kartonky — voices from the square',
      commentUk:
        'Народна галерея протестних плакатів. Голос народу.\nКартонка — це кілька слів, які хтось написав від руки і виніс на вулицю. Тут вони залишаються.',
      commentEn:
        'A people’s gallery of protest signs. The voice of the people.\nA cardboard is a few words someone wrote by hand and took to the street. Here they remain.'
    },
    {
      id: 'nabu',
      nameUk: 'НАБУ',
      nameEn: 'NABU',
      link: 'https://youtu.be/dLGhaHbWCAA',
      iconImg: 'assets/sources/2-nabu.jpg',
      iconText: '▲',
      iconBg: '#0a0a0a',
      iconColor: '#f5c518',
      preview1: 'assets/sources/2-nabu-preview1.jpg',
      cardTitleUk: 'Офіційний YouTube-канал Національного антикорупційного бюро України (НАБУ)',
      cardTitleEn: 'Official YouTube channel of the National Anti-Corruption Bureau of Ukraine (NABU)',
      commentUk:
        'Дуже вдячні Вам НАБУ і САП!!! ❤❤❤\nВи неймовірно хоробрі! І ми з Вами повністю солідарні у боротьбі із корупцією!\n\nУ мене питання до тих, хто каже, що вибори не на часі і вони можуть зачекати до кінця війни. Як з таким рівнем топ-корупції і мафіізації можна розраховувати не те що на перемогу, а хочаб вистояти.',
      commentEn:
        'Deep gratitude to NABU and SAPO!!! ❤❤❤\nYou are incredibly brave. We stand fully with you in the fight against corruption.\n\nA question to those who say elections are not timely and can wait until the war ends: with this level of top-level corruption and mafioso capture, how can one count not on victory — but even on holding the line?'
    },
    {
      id: 'madyar',
      nameUk: 'Мадяр',
      nameEn: 'Madyar',
      link: 'https://t.me/robert_magyar',
      iconImg: 'assets/sources/3-magyarbirds.jpg',
      iconText: 'М',
      iconBg: '#1b4332',
      iconColor: '#fff',
      preview1: 'assets/sources/3-madyar-preview1.jpg',
      cardTitleUk: 'МАДЯР — Командувач СБС ЗСУ 🇺🇦',
      cardTitleEn: 'MADYAR — Commander of SBS AFU 🇺🇦',
      commentUk:
        'Інформація на вагу золота і наша вдячність і 🖤 не має меж.',
      commentEn:
        'Information worth its weight in gold — and our gratitude 🖤 knows no bounds.'
    },
    {
      id: 'up',
      nameUk: 'Українська правда',
      nameEn: 'Ukrainska Pravda',
      link: 'https://youtube.com/channel/UChparf_xrUZ_CJGQY5g4aEg',
      iconImg: 'assets/sources/4-up.jpg',
      iconText: 'УП',
      iconBg: '#7a1520',
      iconColor: '#fff',
      preview1: 'assets/sources/4-up-preview1.jpg',
      cardTitleUk: 'YouTube-канал Української правди',
      cardTitleEn: 'YouTube channel of Ukrainska Pravda',
      commentUk:
        'Дякуємо Вам, Михайле, та Вам, Ярославе!\nДякуємо Вам, Севгіль, і всій команді «УП»!\nЗа виконання СУСПІЛЬНОГО ЗАПИТУ щодо пошуку втікача — генерального прокурора кравченка!\n\nУкраїнці хочуть знати:\nНа які гроші кравченко з родиною влаштувався в Європі, у самому Відні? Адже це надзвичайно дорого!\nЧи не на ті, які він украв в українського народу під час війни?\nА може, на ті, що вкрали його кол-центри у європейців та американців?\n\nВід чинної влади українці вимагають відповідей!\nХто з посадовців відповість за його втечу з України?\nЯкі саме посадовці та з яких структур відповідають за його повернення?',
      commentEn:
        'Thank you, Mykhailo, and thank you, Yaroslav!\nThank you, Sevgil, and the whole UP team!\nFor answering the PUBLIC DEMAND to find the fugitive — Prosecutor General Kravchenko!\n\nUkrainians want to know:\nOn what money did Kravchenko and his family settle in Europe, in Vienna itself? It is extremely expensive!\nWas it not the money he stole from the Ukrainian people during the war?\nOr the money his call centres stole from Europeans and Americans?\n\nUkrainians demand answers from the current authorities!\nWhich officials will answer for his escape from Ukraine?\nWhich officials, from which structures, are responsible for his return?'
    },
    {
      id: 'fedorov',
      nameUk: 'Михайло Федоров',
      nameEn: 'Mykhailo Fedorov',
      link: 'https://www.facebook.com/share/1TmYF4udbQ/',
      iconImg: 'assets/sources/5-m_fedorov.jpg',
      iconText: 'МФ',
      iconBg: '#1877f2',
      iconColor: '#fff',
      preview1: 'assets/sources/5-fedorov-preview1.jpg',
      preview2: 'assets/sources/5-fedorov-preview2.jpg',
      cardTitleUk: 'Михайло Федоров — політик',
      cardTitleEn: 'Mykhailo Fedorov — politician',
      commentUk:
        'Вважаю, що скасування виборів в Україні знищує саме те, за що ведеться наша боротьба — вільна, демократична Україна, де український народ, а не одна людина, є джерелом влади.\n\nСвітова історія знає випадки, коли країни проводили вибори навіть під час жорстоких воєн, щоб зберегти суть вільної держави та довіру народу до влади.',
      commentEn:
        'I believe that cancelling elections in Ukraine destroys exactly what our struggle is for — a free, democratic Ukraine where the Ukrainian people, not one person, are the source of power.\n\nWorld history knows cases when countries held elections even during brutal wars, to preserve the essence of a free state and public trust in government.'
    },
    {
      id: 'epytannia',
      nameUk: 'Є Питання',
      nameEn: 'Ye Pytannia',
      link: 'https://youtube.com/channel/UCLzoT0z2WwyDUAx8LHYzDJw',
      iconImg: 'assets/sources/6-ep.jpg',
      iconText: 'є?',
      iconBg: '#ffffff',
      iconColor: '#111111',
      preview1: 'assets/sources/6-ep-preview1.jpg',
      cardTitleUk: 'YouTube-канал «Є ПИТАННЯ»',
      cardTitleEn: 'YouTube channel “YE PYTANNIA”',
      commentUk:
        'Дякую, Олено!\nДякую, Олександре!\nАктуальність справ «Династія», «Форест Гамп» та «Феміда» набирає обертів.\n\nВиявляється, насправді наш державний світогляд у 2026 році звучить так (далі російською, бо це цитата з оприлюднених НАБУ та САП розмов ексзаступниці керівника Офісу Президента України Ірини Мудрої):\n«Коррупцию нужно систематизировать и контролировать. Не надо с ней бороться. Её надо возглавить».\n\nЦе явно суперечить офіційним заявам влади, які промовляють, щоб сподобатися і догодити українцям та партнерам, і повністю заперечує обіцянки 2019 року.',
      commentEn:
        'Thank you, Olena!\nThank you, Oleksandr!\nThe relevance of the cases “Dynasty”, “Forrest Gump” and “Themis” is only growing.\n\nIt turns out our state worldview in 2026 actually sounds like this (in Russian, because it is a quote from conversations published by NABU and SAPO of former deputy head of the Office of the President of Ukraine Iryna Mudra):\n“Corruption needs to be systematized and controlled. There is no need to fight it. It must be led.”\n\nThis clearly contradicts the official statements of the authorities, spoken to please Ukrainians and partners, and completely denies the promises of 2019.'
    },
    {
      id: 'mokrec',
      nameUk: 'MokRec',
      nameEn: 'MokRec',
      link: 'https://youtube.com/@mokrec',
      iconImg: 'assets/sources/7-mokrec.jpg',
      iconText: 'MR',
      iconBg: '#1a1a1a',
      iconColor: '#e63939',
      preview1: 'assets/sources/7-mokrec-preview1.jpg',
      cardTitleUk: 'YouTube-канал Данила Мокрика',
      cardTitleEn: 'YouTube channel of Danylo Mokryk',
      commentUk:
        'Дякую, Данило!\nОце так тема для дебатів: “В умовах війни національна безпека має пріоритет над антикорупційною прозорістю”.\nKrass! Das ist echt manipulativ.\n\nОскільки антикорупційна прозорість є КРИТИЧНО ВАЖЛИВИМ ЕЛЕМЕНТОМ НАЦІОНАЛЬНОЇ БЕЗПЕКИ!\nТо ці дебати нам пропонують зважити усі за і проти і все ж таки обрати між національною безпекою і національною безпекою.\nOh là là! Складний вибір, мені не під силу.',
      commentEn:
        'Thank you, Danylo!\nWhat a topic for debate: “In wartime, national security should take priority over anti-corruption transparency.”\nKrass! Das ist echt manipulativ.\n\nSince anti-corruption transparency is a CRITICALLY IMPORTANT ELEMENT OF NATIONAL SECURITY,\nthese debates invite us to weigh the pros and cons and somehow choose between national security and national security.\nOh là là! A hard choice — beyond me.'
    },
    {
      id: 'cpk',
      nameUk: 'ЦПК',
      nameEn: 'ANTAC',
      link: 'https://youtube.com/@antac_ukraine',
      iconImg: 'assets/sources/8-anticor.jpg',
      iconText: 'цпк',
      iconBg: '#111111',
      iconColor: '#ffffff',
      cardTitleUk: 'YouTube-канал Центру протидії корупції',
      cardTitleEn: 'YouTube channel of the Anti-Corruption Action Center',
      commentUk:
        'Своїм <a href="https://soroka2027.github.io/manifesto/#/manifest" target="_blank" rel="noopener noreferrer">маніфестом</a> я приєднуюсь до вас, Центре протидії корупції. Приєднуюсь, тому що, як колись написала Маргарет Мітчелл: "Мені соромно. Просто соромно. Мені соромно, що я не брала у всьому цьому участі раніше".<br><br>Сьогодні, під час війни, корупція вимірюється не тільки вкраденою якістю життя народу — вона вимірюється самим життям наших людей. І залишатися осторонь означає ставати співучасником.<br><br>P.S. Приєднатися до великої спільноти однодумців і підтримати Центр протидії корупції можна через офіційний український сервіс <a href="https://antac.org.ua/news/tspk-teper-mozhna-pidtrymaty-na-servisi-base-by-mono/" target="_blank" rel="noopener noreferrer">Base by mono</a>.',
      commentEn:
        'With my <a href="https://soroka2027.github.io/manifesto/#/manifest" target="_blank" rel="noopener noreferrer">manifesto</a> I join you, Anti-Corruption Action Center. I join because, as Margaret Mitchell once wrote: “I am ashamed. Simply ashamed. I am ashamed that I did not take part in all of this earlier.”<br><br>Today, during the war, corruption is measured not only in stolen quality of life — it is measured in the very lives of our people. And to stand aside is to become an accomplice.<br><br>P.S. You can join a large community of like-minded people and support the Anti-Corruption Action Center through the official Ukrainian service <a href="https://antac.org.ua/news/tspk-teper-mozhna-pidtrymaty-na-servisi-base-by-mono/" target="_blank" rel="noopener noreferrer">Base by mono</a>.'
    },
    {
      id: 'censor',
      nameUk: 'Цензор.НЕТ',
      nameEn: 'Censor.NET',
      link: 'https://youtube.com/@censor_net',
      iconImg: 'assets/sources/9-censornet.jpg',
      iconText: 'ЦН',
      iconBg: '#c1121f',
      iconColor: '#ffffff',
      preview1: 'assets/sources/9-censor-preview1.jpg',
      cardTitleUk: 'YouTube-канал Цензор.НЕТ',
      cardTitleEn: 'YouTube channel Censor.NET',
      commentUk:
        'Дякую, Марино! Знову передивилася <a href="https://youtu.be/Ab8QKQrqN60" target="_blank" rel="noopener noreferrer" class="tip-inline-link">цей випуск</a>.<br><br>Поки одні українці воюють, а інші виживають, Зеленський вибудував усі необхідні механізми, щоб правити Україною стільки, скільки сам захоче і як захоче.<br><br><strong>Український парламент.</strong> Арахамія і монокоаліція зі «слуг народу» проголосують за все так, як він забажає.<br><br><strong>Гроші.</strong> Необмежена влада в умовах війни дає йому нескінченний і неконтрольований потік: Зе-ельдорадо для Зе-обраних.<br><br><strong>СБУ.</strong> Голова служби призначається та звільняється одноосібно і свавільно. Величезні тилові відділи мають солідне грошове забезпечення й бронь від мобілізації, а частина цих силовиків використовується для стеження й тиску на слідчих НАБУ і САП, незалежних журналістів та антикорупційних активістів.<br><br><strong>Пропаганда.</strong> Бюджетні гроші, страх перед силовиками та свавільна гра з правилами зняття броні працюють на утримання українських медіа задля створення йому образу національного героя та лідера-спасителя української нації.<br><br><strong>Війна.</strong> Нескінченна, бо кремль воюватиме з ким захоче і скільки захоче, до того ж він не бажає вести мирні переговори з Зеленським та Арахамією.',
      commentEn:
        'Thank you, Maryna! I watched <a href="https://youtu.be/Ab8QKQrqN60" target="_blank" rel="noopener noreferrer" class="tip-inline-link">this episode</a> again.<br><br>While some Ukrainians fight and others survive, Zelenskyy has built every mechanism he needs to rule Ukraine for as long as he wants and however he wants.<br><br><strong>The Ukrainian parliament.</strong> Arakhamia and the Servant of the People monoc coalition will vote for whatever he desires.<br><br><strong>Money.</strong> Unlimited wartime power gives him an endless, uncontrolled flow: a Ze-eldorado for the Ze-chosen.<br><br><strong>The SBU.</strong> The service head is appointed and dismissed unilaterally and arbitrarily. Huge rear departments have solid pay and mobilization exemptions, and some of these forces are used to surveil and pressure NABU and SAPO investigators, independent journalists and anti-corruption activists.<br><br><strong>Propaganda.</strong> Budget money, fear of the security services and arbitrary games with reservation rules keep Ukrainian media in line to craft his image as national hero and savior of the nation.<br><br><strong>War.</strong> Endless, because the Kremlin will fight whom it wants for as long as it wants — and it does not want peace talks with Zelenskyy and Arakhamia.'
    },
    {
      id: 'znua',
      nameUk: 'ZN,UA',
      nameEn: 'ZN,UA',
      link: 'https://zn.ua/ukr/POLITICS/virodzhennja-vladi-jak-zelenskij-dosjah-svojeji-steli-a-sistema-derzhupravlinnja-dna.html',
      iconImg: 'assets/sources/10-znua.jpg',
      iconText: 'ZN',
      iconBg: '#0d1b2a',
      iconColor: '#e0e1dd',
      preview1: 'assets/sources/10-znua-preview1.jpg',
      cardTitleUk: 'Дзеркало тижня',
      cardTitleEn: 'Dzerkalo Tyzhnia',
      commentUk:
        'Дякую, Інно!\nЗеленський нам і партнерам каже: скільки буде тривати війна, стільки і буде його влада. Але, тривалість війни визначається бажанням кремля воювати з Україною. Отже виходить, що тепер вже НЕ народ України вирішує - хто буде лідером його нації, а путін.\n\nКартонкові протести - це факт КАТЕГОРИЧНОЇ незгоди українців із діючою владою, це ЧІТКИЙ знак того, що владі не вдасться перетворити Україну в анти-демократію!\n\nЩоб бути сильними і успішно протистояти ворогу, і вистояти у цій страшній і невідомо скільки тривалій війні, нам необхідно зняти внутрішню суспільну напругу і знову об\'єднати суспільство!\n\nВИБОРИ - це момент найбільшої єдності суспільства. Момент прояснення усіх деталей суспільного договору. Момент згоди меншості із більшістю щодо лідера нації, якому увесь загал віддає верховну владу на суворо обмежений термін.',
      commentEn:
        'Thank you, Inna!\nZelenskyy tells us and our partners: as long as the war lasts, so will his power. But the duration of the war is determined by the Kremlin’s will to fight Ukraine. So it turns out that it is no longer the people of Ukraine who decide who will lead their nation — it is Putin.\n\nThe cardboard protests are a fact of CATEGORICAL disagreement by Ukrainians with the current authorities, a CLEAR sign that the authorities will not succeed in turning Ukraine into an anti-democracy!\n\nTo be strong and successfully resist the enemy, and to hold out in this terrible war of unknown length, we need to ease internal social tension and reunite society!\n\nELECTIONS are the moment of greatest unity in society. A moment of clarifying every detail of the social contract. A moment when the minority agrees with the majority on the nation’s leader, to whom the whole public entrusts supreme power for a strictly limited term.'
    },
    {
      id: 'radionv',
      nameUk: 'Radio NV',
      nameEn: 'Radio NV',
      link: 'https://youtube.com/@radionvua',
      iconImg: 'assets/sources/11-radionv.jpg',
      iconText: 'NV',
      iconBg: '#e30613',
      iconColor: '#ffffff',
      cardTitleUk: 'YouTube-канал Radio NV',
      cardTitleEn: 'YouTube channel Radio NV',
      commentUk:
        '<a href="https://youtu.be/f1MB_e9p7Vs" target="_blank" rel="noopener noreferrer">Випуск</a> від 28 листопада 2026 року<br><strong>ВІЙСЬКОВІ ВИМАГАЮТЬ НЕГАЙНОЇ ВІДСТАВКИ ПРИЗНАЧЕНЦЯ ЗЕЛЕНСЬКОГО</strong><br><br>Олексію, ДЯКУЄМО ВАМ ЗА ЗАХИСТ! Дякуємо, Власто! Надзвичайно важливий етер для усіх нас! Уважно стежимо за розвитком подій.<br><br><img src="assets/sources/11-radionv-preview1.jpg" alt="" style="width:100%;border-radius:8px;display:block;" /><br><hr style="border:none;border-top:1px solid #ddd;margin:0.75rem 0;" /><br><a href="https://youtu.be/TkvBZHY92-8" target="_blank" rel="noopener noreferrer">Випуск</a> від 14 грудня 2026 року<br><strong>СХЕМИ ПОВЕРНУЛИСЯ</strong><br><br>Михайло Ткач і Роман Романюк, журналісти-розслідувачі «Української правди», у програмі «Урядовий квартал» на Radio NV — про справу Галущенка та збільшення застави до 170 мільйонів, корупцію на енергетичному ринку, атаки на НАБУ і САП, реформу ДБР та конкурси на керівні держпосади як інструмент збереження системного впливу.<br>І це все відбувається в момент, коли Україна бореться за своє існування.<br><br>Дякуємо вам, Михайле і Романе!<br>Ваша журналістська робота зараз надзвичайно потрібна і на часі!<br><br><img src="assets/sources/11-radionv-preview2.jpg" alt="" style="width:100%;border-radius:8px;display:block;" />',
      commentEn:
        '<a href="https://youtu.be/f1MB_e9p7Vs" target="_blank" rel="noopener noreferrer">Episode</a> of 28 November 2026<br><strong>SERVICE MEMBERS DEMAND THE IMMEDIATE RESIGNATION OF ZELENSKYY’S APPOINTEE</strong><br><br>Oleksii, THANK YOU FOR THE DEFENSE! Thank you, Vlast! An extremely important broadcast for all of us. We are watching developments closely.<br><br><img src="assets/sources/11-radionv-preview1.jpg" alt="" style="width:100%;border-radius:8px;display:block;" /><br><hr style="border:none;border-top:1px solid #ddd;margin:0.75rem 0;" /><br><a href="https://youtu.be/TkvBZHY92-8" target="_blank" rel="noopener noreferrer">Episode</a> of 14 December 2026<br><strong>THE SCHEMES ARE BACK</strong><br><br>Mykhailo Tkach and Roman Romaniuk, investigative journalists of Ukrainska Pravda, on Radio NV’s “Uriadovyi kvartal” — on the Halushchenko case and the bail raised to 170 million, corruption in the energy market, attacks on NABU and SAPO, DBR reform, and competitions for top state posts as a tool to preserve systemic influence.<br>And all of this while Ukraine is fighting for its existence.<br><br>Thank you, Mykhailo and Roman!<br>Your journalism is urgently needed right now.<br><br><img src="assets/sources/11-radionv-preview2.jpg" alt="" style="width:100%;border-radius:8px;display:block;" />'
    },
    {
      id: 'tytanovi',
      nameUk: 'TYTANOVI',
      nameEn: 'TYTANOVI',
      link: 'https://youtube.com/@tytanovi-rehab',
      iconImg: 'assets/sources/14-tytanovi.jpg',
      iconText: 'Т',
      iconBg: '#2d3436',
      iconColor: '#dfe6e9',
      preview1: 'assets/sources/14-tytanovi-preview1.jpg',
      cardTitleUk: 'Канал протезно-реабілітаційного центру TYTANOVI',
      cardTitleEn: 'Channel of the TYTANOVI prosthetic rehabilitation center',
      commentUk:
        'Велика вдячність і шана нашим Захисникам!\nСил Вам і благополучного відновлення!',
      commentEn:
        'Deep gratitude and respect to our Defenders!\nStrength to you and a successful recovery!'
    },
    {
      id: 'showbisyky',
      nameUk: 'ШОУБІСИКИ',
      nameEn: 'SHOWBISYKY',
      link: 'https://youtube.com/@show_bisyky',
      iconImg: 'assets/sources/15-showbisyky.jpg',
      iconText: 'ШБ',
      iconBg: '#111111',
      iconColor: '#ffffff',
      preview1: 'assets/sources/15-showbisyky-preview1.jpg',
      cardTitleUk: 'YouTube-канал ШОУБІСИКИ',
      cardTitleEn: 'YouTube channel SHOWBISYKY',
      commentUk:
        'Якщо втомилися від цілодобових бомбардувань і смертей навколо й невпинно шукаєте відповідь на запитання <strong>«Кому в Зе-епоху жити добре?»</strong>, то <a href="https://youtu.be/FiCpeSWwsG8" target="_blank" rel="noopener noreferrer">цей випуск</a> саме для Вас.<br><br>Дякую, Марино!<br>Чим далі в ліс, тим абсурднішою стає жаба. З огляду на невимовну ціну її квакання, її авторитарна пиха та ілюзія, що лише вона знає «як краще», здаються злочином.<br><br>І ні, я досі не в захваті від смажених жаб… Але коли за справу береться такий «Chef» — це просто chef-d\'œuvre! 🤌✨ Bon appétit!',
      commentEn:
        'If you are tired of round-the-clock shelling and death around you and keep looking for an answer to <strong>“Who lives well in the Ze-era?”</strong>, then <a href="https://youtu.be/FiCpeSWwsG8" target="_blank" rel="noopener noreferrer">this episode</a> is for you.<br><br>Thank you, Maryna!<br>The deeper into the woods, the more absurd the frog becomes. Given the unspeakable price of its croaking, its authoritarian arrogance and the illusion that only it knows “what’s best” look like a crime.<br><br>And no, I am still not a fan of fried frogs… But when a “Chef” like this takes over — it is simply a chef-d\'œuvre! 🤌✨ Bon appétit!'
    },
    {
      id: 'espreso',
      nameUk: 'Espreso.TV',
      nameEn: 'Espreso.TV',
      link: 'https://youtube.com/@espresotv',
      iconImg: 'assets/sources/16-espreso.jpg',
      iconText: 'E',
      iconBg: '#0b7a4b',
      iconColor: '#ffffff',
      preview1: 'assets/sources/16-espreso-preview1.jpg',
      cardTitleUk: 'YouTube-канал Espreso.TV',
      cardTitleEn: 'YouTube channel Espreso.TV',
      commentUk:
        'Важливо переймати успішний досвід країн, які раніше стикнулися з нашими проблемами.<br>Нащо витрачати цінні ресурси: часу, енергії і грошей, щоб заново винаходити велосипед.<br><br>Дякую, Espreso.TV!<br>Дякую, Віталію!<br>Рекомендую усім <a href="https://youtu.be/a02MCDmLjzA" target="_blank" rel="noopener noreferrer">подивитися цей випуск</a>.<br><br>Віталій Портников пояснює різницю між військовою та політичною цензурою, наводить приклади з досвіду ізраїльських медіа та розповідає, чому журналісти мають говорити про неефективність влади навіть під час війни.',
      commentEn:
        'It is important to adopt the successful experience of countries that faced our problems earlier.<br>Why spend precious resources — time, energy and money — reinventing the wheel.<br><br>Thank you, Espreso.TV!<br>Thank you, Vitaly!<br>I recommend everyone <a href="https://youtu.be/a02MCDmLjzA" target="_blank" rel="noopener noreferrer">watch this episode</a>.<br><br>Vitaly Portnykov explains the difference between military and political censorship, gives examples from Israeli media experience, and tells why journalists must talk about government inefficiency even during war.'
    },
    {
      id: 'butusov',
      nameUk: 'Бутусов Плюс',
      nameEn: 'Butusov Plus',
      link: 'http://www.youtube.com/@ButusovPlus',
      iconImg: 'assets/sources/17-butusov.jpg',
      iconText: 'Б+',
      iconBg: '#1a1a1a',
      iconColor: '#fff',
      preview1: 'assets/sources/17-butusov-preview1.jpg',
      slides: [
        'assets/sources/17-butusov-slide1.jpg',
        'assets/sources/17-butusov-slide2.jpg',
        'assets/sources/17-butusov-slide3.jpg',
        'assets/sources/17-butusov-slide4.jpg'
      ],
      cardTitleUk: 'YouTube-канал Бутусов Плюс',
      cardTitleEn: 'YouTube channel Butusov Plus',
      commentUk:
        'Україна у війні! Важкі часи, і кожна копійка на рахунку. Тому платникам податків необхідно знати, скільки їм обходиться шикарне життя топ-посадовців СБУ — зокрема забезпечення цього конкретного держслужбовця, генерала СБУ Дуки. Для нього мільйон — дрібниця, «такі собі гроші». Але в Україні мінімальна пенсія — близько 50 євро.<br><br>Може, саме тому ми такі бідні: мізерні пенсії й зарплати і не вистачає на гідне забезпечення військових?<br><br>Самі <a href="https://www.youtube.com/live/mFvqrgPLN-U" target="_blank" rel="noopener noreferrer">подивіться</a> і зробіть висновки.<br><br>У народі ставлення до СБУ вкрай суперечливе.<br>З одного боку, топ-генерали СБУ фігурують у справах НАБУ і підозрюються у державній зраді:',
      commentEn:
        'Ukraine is at war. Hard times, and every kopiyka counts. Taxpayers need to know how much the luxurious life of top SBU officials costs them — including the upkeep of this particular civil servant, SBU general Duka. For him a million is a trifle, “just some money.” But in Ukraine the minimum pension is about 50 euros.<br><br>Maybe that is why we are so poor: meagre pensions and salaries, and not enough for decent support of the military.<br><br><a href="https://www.youtube.com/live/mFvqrgPLN-U" target="_blank" rel="noopener noreferrer">Watch it yourself</a> and draw your own conclusions.<br><br>Public attitudes toward the SBU are deeply contradictory.<br>On the one hand, top SBU generals appear in NABU cases and are suspected of high treason:',
      commentAfterUk:
        'І на противагу цьому — бойові підрозділи СБУ є прикладом майстерності, мужності, честі і вірності народу України!',
      commentAfterEn:
        'And in contrast — the SBU’s combat units are an example of skill, courage, honor and loyalty to the people of Ukraine!'
    }
  ];

  nextSlide(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    const slides = this.active?.slides;
    if (!slides?.length) return;
    this.slideIndex = (this.slideIndex + 1) % slides.length;
  }

  prevSlide(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    const slides = this.active?.slides;
    if (!slides?.length) return;
    this.slideIndex = (this.slideIndex - 1 + slides.length) % slides.length;
  }

  get title() {
    return this.currentLang === 'uk' ? 'Інфопростір' : 'Infospace';
  }

  get motto() {
    return this.currentLang === 'uk' ? this.mottoUk : this.mottoEn;
  }

  get active(): SourceItem | null {
    return this.sources.find((s) => s.id === this.activeId) || null;
  }

  get goLabel() {
    return this.currentLang === 'uk' ? 'Перейти' : 'Open';
  }

  switchLang(lang: 'uk' | 'en') {
    this.currentLang = lang;
  }

  onSourceEnter(id: string, event?: Event) {
    if (this.isCoarsePointer()) return;
    this.clearHideTimer();
    this.setActive(id);
  }

  onStageLeave() {
    if (this.isCoarsePointer()) return;
    this.clearHideTimer();
    this.hideTimer = setTimeout(() => this.clearActive(), 280);
  }

  onSourceActivate(id: string, event: Event) {
    event.preventDefault();
    event.stopPropagation();
    this.setActive(id);
    if (this.isCoarsePointer()) {
      setTimeout(() => {
        this.heroBlock?.nativeElement?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 50);
    }
  }

  private setActive(id: string) {
    this.activeId = id;
    this.slideIndex = 0;
    this.resetHideTimer();
  }

  clearActive() {
    this.activeId = null;
    this.showDesktopTip = false;
    this.clearHideTimer();
  }

  private resetHideTimer() {
    this.clearHideTimer();
    this.hideTimer = setTimeout(() => this.clearActive(), this.hideDelayMs);
  }

  private clearHideTimer() {
    if (this.hideTimer) {
      clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
  }


  onTipEnter() {
    this.clearHideTimer();
  }

  onStripScroll() {
    if (!this.activeId || this.isCoarsePointer()) return;
    const el = document.querySelector(
      `.source-item[data-source-id="${this.activeId}"]`
    ) as HTMLElement | null;
    this.positionDesktopTip(el ?? undefined);
  }

  private positionDesktopTip(anchor?: HTMLElement) {
    if (!anchor || this.isCoarsePointer()) {
      this.showDesktopTip = false;
      return;
    }
    const r = anchor.getBoundingClientRect();
    const gap = 14;
    const tipWidth = 340;
    let left = r.right + gap;
    if (left + tipWidth > window.innerWidth - 12) {
      left = Math.max(12, r.left - tipWidth - gap);
    }
    let top = r.top + r.height / 2;
    const estH = 280;
    top = Math.min(Math.max(top, estH / 2 + 8), window.innerHeight - estH / 2 - 8);
    this.tipTop = top;
    this.tipLeft = left;
    this.showDesktopTip = true;
  }

  private isCoarsePointer(): boolean {
    return typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
  }

  ngOnDestroy() {
    this.clearHideTimer();
  }
}
