import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';

interface PairStep {
  id: string;
  pair: number;
  kind: 'prompt' | 'answer';
  labelUk: string;
  labelEn: string;
  iconText: string;
  bodyUk: string;
  bodyEn: string;
  ready: boolean;
}

interface DialoguePair {
  pair: number;
  prompt: PairStep;
  answer: PairStep;
}

@Component({
  selector: 'app-my-move',
  standalone: true,
  imports: [CommonModule, SidebarComponent],
  templateUrl: './my-move.component.html',
  styleUrls: ['./my-move.component.scss']
})
export class MyMoveComponent implements OnDestroy {
  currentLang: 'uk' | 'en' = 'uk';
  activeId: string | null = null;
  private hideTimer: ReturnType<typeof setTimeout> | null = null;

  /** 13 pairs; only 1 and 13 filled for now */
  pairs: DialoguePair[] = this.buildPairs();

  private buildPairs(): DialoguePair[] {
    const list: DialoguePair[] = [];
    for (let n = 1; n <= 13; n++) {
      list.push({
        pair: n,
        prompt: {
          id: `p${n}`,
          pair: n,
          kind: 'prompt',
          labelUk: `Промпт ${n}`,
          labelEn: `Prompt ${n}`,
          iconText: '?',
          bodyUk: [1, 2, 3, 4, 5, 6, 7, 8, 9, 13].includes(n) ? '' : '…',
          bodyEn: [1, 2, 3, 4, 5, 6, 7, 8, 9, 13].includes(n) ? '' : '…',
          ready: [1, 2, 3, 4, 5, 6, 7, 8, 9, 13].includes(n)
        },
        answer: {
          id: `a${n}`,
          pair: n,
          kind: 'answer',
          labelUk: `Відповідь ${n}`,
          labelEn: `Answer ${n}`,
          iconText: 'ШІ',
          bodyUk: [1, 2, 3, 4, 5, 6, 7, 8, 9, 13].includes(n) ? '' : '…',
          bodyEn: [1, 2, 3, 4, 5, 6, 7, 8, 9, 13].includes(n) ? '' : '…',
          ready: [1, 2, 3, 4, 5, 6, 7, 8, 9, 13].includes(n)
        }
      });
    }

    // Pair 1
    list[0].prompt.bodyUk =
      'Як відбувся запуск та поширення чуток про відставку Мадяра?';
    list[0].prompt.bodyEn =
      'How were the rumors about Madyar’s resignation launched and spread?';
    list[0].answer.bodyUk =
      'Першоджерелом вкиду виступив сайт From.ua. Далі новину, посилаючись на нього, передрукував сайт kp.ua.\n\nГоловним же рупором цієї історії в Telegram, який остаточно зв\'язав тему відставки Мадяра з іменем Давида Арахамії, став великий анонімний Telegram-канал «УС» (Україна Зараз), який має понад 1,4 млн підписників.';
    list[0].answer.bodyEn =
      'The primary source of the leak was From.ua. The story was then reprinted by kp.ua, citing it.\n\nThe main Telegram amplifier that finally tied Madyar’s resignation to David Arakhamia was the large anonymous channel “US” (Ukraine Now), with over 1.4 million subscribers.';

    
    // Pair 2
    list[1].prompt.bodyUk =
      'Хто власник Telegram-каналу «УС» (Україна Зараз), на якому зв\'язали тему відставки Мадяра із іменем Арахамії?';
    list[1].prompt.bodyEn =
      'Who owns the Telegram channel “US” (Ukraine Now), which tied Madyar’s resignation to Arakhamia’s name?';
    list[1].answer.bodyUk =
      'Власником цього каналу за даними розслідувачів та політиків є В\'ячеслав Мішалов. Він має серйозні ресурси в інтернет-сфері, зокрема є співзасновником великого провайдера «Фрегат», і контролює низку анонімних інформаційних майданчиків.';
    list[1].answer.bodyEn =
      'According to investigators and politicians, the owner of this channel is Viacheslav Mishalov. He has significant resources in the internet sphere, including co-founding the large provider “Fregat”, and controls a number of anonymous information platforms.';

    // Pair 3
    list[2].prompt.bodyUk =
      'Який у Мішалова може бути мотив поширювати у своїх медіа-ресурсах розповсюдження чуток, що Арахамія намагається змістити Мадяра?';
    list[2].prompt.bodyEn =
      'What motive might Mishalov have for spreading, through his media resources, rumors that Arakhamia is trying to remove Madyar?';
    list[2].answer.bodyUk =
      'У підсумку ми маємо ситуацію, в якій сітка медіаресурсів, підконтрольна В\'ячеславу Мішалову, майстерно використала реальне напруження навколо закупівель дронів і політичної ваги командувача СБС, щоб вивести це протистояння у публічне поле.';
    list[2].answer.bodyEn =
      'In the end we have a situation in which the media network controlled by Viacheslav Mishalov skillfully used real tension around drone procurement and the political weight of the SBS commander to take this confrontation into the public arena.';

    
    // Pair 4
    list[3].prompt.bodyUk =
      'Чи пов\'язують Мішалова з інтернет кампанією проти Михайла Федорова, у зв\'язку із його відставкою і картонковими протестами?';
    list[3].prompt.bodyEn =
      'Is Mishalov linked to the online campaign against Mykhailo Fedorov in connection with his resignation and the cardboard protests?';
    list[3].answer.bodyUk =
      'Так, В\'ячеслава Мішалова та підконтрольний йому Telegram-канал «Украина Сейчас» («УС») безпосередньо пов\'язують із медійною кампанією проти Михайла Федорова під час «Картонкового Майдану» в липні–серпні 2026 року.\n\nРесурси Мішалова брали активну участь у дискредитації та замовчуванні цих протестів.';
    list[3].answer.bodyEn =
      'Yes. Viacheslav Mishalov and the Telegram channel “Ukraina Seichas” (“US”), controlled by him, are directly linked to the media campaign against Mykhailo Fedorov during the “Cardboard Maidan” in July–August 2026.\n\nMishalov’s resources took an active part in discrediting and silencing those protests.';

    // Pair 5
    list[4].prompt.bodyUk =
      'Як мережа «Труха» пов\'язана із хейтом і агресивними медіа атаками на Михайла Федорова і хто її власник?';
    list[4].prompt.bodyEn =
      'How is the “Trukha” network linked to hate and aggressive media attacks on Mykhailo Fedorov, and who owns it?';
    list[4].answer.bodyUk =
      '«Труха» масовано прив\'язувала Михайла Федорова до скандалів із ТЦК та дискредитувала його реформи. Координацію цієї атаки пов\'язували з об\'єднаними інтересами великих бізнес-груп, що заробляють на військових закупівлях, де Михайло Федоров намагався зламати корупційні схеми.\n\nУ квітні 2026 року Микола Удянський — відомий харківський IT-підприємець та криптобізнесмен уклав угоду на мільйони доларів (або мільярди гривень) із засновником мережі Максимом Лавриненком.\nЗа криптоінвестиціями Удянського у купівлю «Трухи» стояв безпосередньо Давид Арахамія, який використовує цей ресурс як інструмент медійного впливу у внутрішньополітичних протистояннях.\n\nСаме після цієї зміни кулуарних господарів тон каналу щодо реформ Федорова різко змінився на агресивний чорний піар.';
    list[4].answer.bodyEn =
      '“Trukha” massively tied Mykhailo Fedorov to TCC scandals and discredited his reforms. Coordination of this attack was linked to the shared interests of large business groups that profit from military procurement, where Fedorov tried to break corruption schemes.\n\nIn April 2026, Mykola Udiansky — a well-known Kharkiv IT entrepreneur and crypto businessman — struck a deal worth millions of dollars (or billions of hryvnias) with the network’s founder, Maksym Lavrynenko.\nBehind Udiansky’s crypto investment in buying “Trukha” stood David Arakhamia himself, who uses this resource as a tool of media influence in internal political conflicts.\n\nIt was after this change of behind-the-scenes owners that the channel’s tone toward Fedorov’s reforms sharply turned into aggressive black PR.';

    
    // Pair 6
    list[5].prompt.bodyUk =
      'Які загальні інтереси Мішалова, Арахамії, Удянського щодо відставки Мадяра?';
    list[5].prompt.bodyEn =
      'What shared interests do Mishalov, Arakhamia and Udiansky have regarding Madyar’s resignation?';
    list[5].answer.bodyUk =
      'В\'ячеслава Мішалова, Давида Арахамію та Миколу Удянського об\'єднує спільна медійно-політична екосистема, яка використовується для скоординованих інформаційних кампаній у Telegram. Хоча кожен із них виконує свою роль, їхні спільні інтереси навколо тиску на Роберта Бровді («Мадяра») та Сили безпілотних систем (СБС) зводяться до трьох головних чинників:\n1. Спільний інструмент — Медіапул «Труха» та «УС».\n2. Спільний інтерес: Контроль за ринком безпілотників та ІТ.\n3. Медіашантаж як політична бізнес-модель.';
    list[5].answer.bodyEn =
      'Viacheslav Mishalov, David Arakhamia and Mykola Udiansky are united by a shared media-political ecosystem used for coordinated information campaigns on Telegram. Although each plays his own role, their common interests around pressure on Robert Brovdi (“Madyar”) and the Unmanned Systems Forces (SBS) come down to three main factors:\n1. Shared tool — the “Trukha” and “US” media pool.\n2. Shared interest: control of the drone and IT market.\n3. Media blackmail as a political business model.';

    // Pair 7
    list[6].prompt.bodyUk =
      'Розкажи докладніше про спільний інструмент — Медіапул «Труха» та «УС», який використовує «тріада» Арахамія - Удянський - Мішалов у своєму тиску на Роберта Бровді («Мадяра») та Сили безпілотних систем (СБС).';
    list[6].prompt.bodyEn =
      'Tell more about the shared tool — the “Trukha” and “US” media pool — that the Arakhamia–Udiansky–Mishalov “triad” uses in pressure on Robert Brovdi (“Madyar”) and the Unmanned Systems Forces (SBS).';
    list[6].answer.bodyUk =
      'Це найпотужніший тіньовий медіаконгломерат в українському сегменті Telegram. Загальна аудиторія мереж «Труха» та «УС» (Украина Сейчас) разом із регіональними філіями перевищує 10–12 мільйонів підписників, що дозволяє їм миттєво формувати потрібний інформаційний порядок денний та здійснювати скоординований тиск на військово-політичне керівництво.\n\nЦей спільний інструмент довів свою руйнівну ефективність ще під час відставки Михайла Федорова, і зараз тріада намагається застосувати ту саму перевірену схему «кілерства» та примусу до компромісів проти новостворених Сил безпілотних систем.';
    list[6].answer.bodyEn =
      'This is the most powerful shadow media conglomerate in the Ukrainian Telegram segment. The combined audience of the “Trukha” and “US” (Ukraina Seichas) networks, including regional branches, exceeds 10–12 million subscribers, allowing them to instantly shape the needed information agenda and apply coordinated pressure on military-political leadership.\n\nThis shared tool already proved its destructive effectiveness during Mykhailo Fedorov’s resignation; now the triad is trying to apply the same tested scheme of “hit jobs” and forced compromises against the newly created Unmanned Systems Forces.';

    
    // Pair 8
    list[7].prompt.bodyUk =
      'Розкажи докладніше про спільний інтерес «тріади» Арахамія - Удянський - Мішалов щодо контролю за ринком безпілотників та ІТ.';
    list[7].prompt.bodyEn =
      'Tell more about the shared interest of the Arakhamia–Udiansky–Mishalov “triad” in controlling the drone and IT market.';
    list[7].answer.bodyUk =
      'Мотив Арахамії та Удянського: як представники політичного та крипто-технологічного лобі, вони зацікавлені в тому, щоб фінансові потоки на оборонні технології, цифровізацію та закупівлю дронів проходили через підконтрольні їм урядові чи парламентські структури.\n\nЧому заважає «Мадяр»?\n\nСБС під керівництвом Бровді діють як самостійний, максимально незалежний військовий інститут із прямим виходом на президента. Окрім того, Мадяр має колосальний авторитет і самостійно збирає сотні мільйонів гривень напряму від суспільства, оминаючи будь-яких кулуарних посередників.\nЗміщення Мадяра або перепідпорядкування СБС відкриває шлях до контролю над багатомільярдним бюджетом технологічної війни.';
    list[7].answer.bodyEn =
      'The motive of Arakhamia and Udiansky: as representatives of a political and crypto-tech lobby, they want defence-technology, digitalisation and drone-procurement money to flow through government or parliamentary structures they control.\n\nWhy does “Madyar” get in the way?\n\nUnder Brovdi, the SBS operates as an independent military institution with a direct line to the president. Madyar also has huge public authority and raises hundreds of millions of hryvnias directly from society, bypassing any behind-the-scenes middlemen.\nRemoving Madyar or re-subordinating the SBS opens a path to control over the multi-billion budget of technological warfare.';

    // Pair 9
    list[8].prompt.bodyUk =
      'Розкажи докладніше про медіашантаж як політичну бізнес-модель, що використовує «тріада» Арахамія - Удянський - Мішалов у своєму тиску на Роберта Бровді («Мадяра») та Сили безпілотних систем (СБС).';
    list[8].prompt.bodyEn =
      'Tell more about media blackmail as a political business model used by the Arakhamia–Udiansky–Mishalov “triad” in pressure on Robert Brovdi (“Madyar”) and the Unmanned Systems Forces (SBS).';
    list[8].answer.bodyUk =
      'У цьому контексті медіашантаж як політична бізнес-модель включає:\n1. Створення штучного конфлікту: Публічно звинувачуючи Арахамію у спробах змістити «Мадяра», пулу вдається тримати у напрузі обох суб\'єктів. Арахамія отримує привід для офіційного обговорення «проблеми Мадяра» на найвищому рівні під приводом суспільного резонансу.\n\n2. Шантаж через «двосічний меч»: Схема працює так: один канал атакує («УС»), а інший («Труха») пропонує «медійну тишу» чи виправдання в обмін на поступки. У випадку з СБС це спроба змусити Роберта Бровді або командування ЗСУ піти на компроміси щодо кадрових призначень усередині структури або погодитися на специфічних постачальників безпілотних технологій, яких лобіює тріада.';
    list[8].answer.bodyEn =
      'In this context, media blackmail as a political business model includes:\n1. Creating an artificial conflict: by publicly accusing Arakhamia of trying to remove “Madyar,” the pool keeps both sides under pressure. Arakhamia gets a pretext to discuss the “Madyar problem” at the highest level under the cover of public resonance.\n\n2. Blackmail via a “double-edged sword”: one channel attacks (“US”), while another (“Trukha”) offers “media silence” or justification in exchange for concessions. In the SBS case, this is an attempt to force Robert Brovdi or AFU command into compromises on internal appointments or to accept specific drone-technology suppliers lobbied by the triad.';

    // Pair 13 (replaces former pair-1 summary)
    // Pair 13 (replaces former pair-1 summary)
    // Pair 13 (replaces former pair-1 summary)
    // Pair 13 (replaces former pair-1 summary)
    // Pair 13 (replaces former pair-1 summary)
    list[12].prompt.bodyUk =
      'Якщо підсумувати, який зв\'язок між Мішаловим, Арахамією і Удянським щодо відставки Мадяра?';
    list[12].prompt.bodyEn =
      'To sum up, what is the connection between Mishalov, Arakhamia and Udiansky regarding Madyar’s resignation?';
    list[12].answer.bodyUk =
      'Резюме: Мішалов, Арахамія та Удянський — це не просто випадкові фігури. Вони є елементами одного політично-медійного синдикату.\n\nЧутки про відставку «Мадяра» потрібні їм для послаблення позицій командувача СБС, дискредитації його незалежності та, зрештою, для встановлення контролю над технологічним сектором оборони України.';
    list[12].answer.bodyEn =
      'Summary: Mishalov, Arakhamia and Udiansky are not random figures. They are elements of one political-media syndicate.\n\nRumors about “Madyar’s” resignation serve to weaken the SBS commander’s position, discredit his independence and ultimately gain control over Ukraine’s technological defence sector.';

    return list;
  }

  switchLang(lang: 'uk' | 'en') {
    this.currentLang = lang;
  }

  get title() {
    return this.currentLang === 'uk' ? 'Мій хід' : 'My Move';
  }

  get intro() {
    return this.currentLang === 'uk'
      ? 'У маніфесті я сказала, чому більше не можу лишатися аполітичною. Тут — конкретний крок: розбір інформаційної атаки, яка б’є по здатності країни воювати й залишатися демократією. Дивіться не лише висновок, а й шлях до нього.'
      : 'In the manifesto I said why I can no longer remain apolitical. Here is a concrete step: an analysis of an information attack that hits the country’s ability to fight and remain a democracy. Look not only at the conclusion, but at the path to it.';
  }

  get articleTitle() {
    return this.currentLang === 'uk'
      ? 'Хто колихає мережі балачками про відставку Мадяра і навіщо?'
      : 'Who is stirring the networks with talk of Madyar’s resignation — and why?';
  }

  get processLabel() {
    return this.currentLang === 'uk'
      ? 'Людина & ШІ: від чуток до схеми'
      : 'Human & AI: from rumors to the scheme';
  }

  get finalLabel() {
    return this.currentLang === 'uk' ? 'Фінальний текст' : 'Final text';
  }

  get activeStep(): PairStep | null {
    for (const p of this.pairs) {
      if (p.prompt.id === this.activeId) return p.prompt;
      if (p.answer.id === this.activeId) return p.answer;
    }
    return null;
  }

  get tipLabel() {
    const s = this.activeStep;
    if (!s) return '';
    return this.currentLang === 'uk' ? s.labelUk : s.labelEn;
  }

  get tipBody() {
    const s = this.activeStep;
    if (!s) return '';
    return this.currentLang === 'uk' ? s.bodyUk : s.bodyEn;
  }

  onStepActivate(step: PairStep, event: Event) {
    event.preventDefault();
    event.stopPropagation();
    if (!step.ready) return;
    if (this.activeId === step.id) {
      this.clearActive();
      return;
    }
    this.activeId = step.id;
  }

  onStepEnter(step: PairStep) {
    if (this.isCoarsePointer()) return;
    if (!step.ready) return;
    this.activeId = step.id;
  }

  onStripLeave() {
    if (this.isCoarsePointer()) return;
    this.clearHideTimer();
    this.hideTimer = setTimeout(() => this.clearActive(), 280);
  }

  onTipEnter() {
    this.clearHideTimer();
  }

  clearActive() {
    this.activeId = null;
    this.clearHideTimer();
  }

  private clearHideTimer() {
    if (this.hideTimer) {
      clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
  }

  private isCoarsePointer(): boolean {
    return typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
  }

  ngOnDestroy() {
    this.clearHideTimer();
  }
}
