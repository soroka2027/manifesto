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
          bodyUk: [1, 2, 3, 13].includes(n) ? '' : '…',
          bodyEn: [1, 2, 3, 13].includes(n) ? '' : '…',
          ready: [1, 2, 3, 13].includes(n)
        },
        answer: {
          id: `a${n}`,
          pair: n,
          kind: 'answer',
          labelUk: `Відповідь ${n}`,
          labelEn: `Answer ${n}`,
          iconText: 'ШІ',
          bodyUk: [1, 2, 3, 13].includes(n) ? '' : '…',
          bodyEn: [1, 2, 3, 13].includes(n) ? '' : '…',
          ready: [1, 2, 3, 13].includes(n)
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
