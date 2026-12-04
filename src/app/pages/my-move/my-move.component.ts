import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';

interface PairStep {
  id: string;
  kind: 'prompt' | 'answer';
  labelUk: string;
  labelEn: string;
  iconText: string;
  bodyUk: string;
  bodyEn: string;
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

  /** Dialogue steps shown as strip pairs: prompt & answer */
  steps: PairStep[] = [
    {
      id: 'p1',
      kind: 'prompt',
      labelUk: 'Промпт 1',
      labelEn: 'Prompt 1',
      iconText: '?',
      bodyUk:
        'Покажи зв\'язок і загальні інтереси Мішалова, Арахамії, Удянського щодо відставки Мадяра.',
      bodyEn:
        'Show the connection and shared interests of Mishalov, Arakhamia and Udiansky regarding Madyar’s resignation.'
    },
    {
      id: 'a1',
      kind: 'answer',
      labelUk: 'Відповідь 1',
      labelEn: 'Answer 1',
      iconText: 'ШІ',
      bodyUk:
        'Мішалов, Арахамія та Удянський — це не просто випадкові фігури. Вони є елементами одного політично-медійного синдикату. Чутки про відставку «Мадяра» потрібні їм для послаблення позицій командувача СБС, дискредитації його незалежності та, зрештою, для встановлення контролю над технологічним сектором оборони України.',
      bodyEn:
        'Mishalov, Arakhamia and Udiansky are not random figures. They are elements of one political-media syndicate. Rumors about “Madyar’s” resignation serve to weaken the SBS commander’s position, discredit his independence and ultimately gain control over Ukraine’s technological defence sector.'
    }
  ];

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

  get active(): PairStep | null {
    return this.steps.find((s) => s.id === this.activeId) || null;
  }

  get tipLabel() {
    if (!this.active) return '';
    return this.currentLang === 'uk' ? this.active.labelUk : this.active.labelEn;
  }

  get tipBody() {
    if (!this.active) return '';
    return this.currentLang === 'uk' ? this.active.bodyUk : this.active.bodyEn;
  }

  onStepActivate(id: string, event: Event) {
    event.preventDefault();
    event.stopPropagation();
    if (this.activeId === id) {
      this.clearActive();
      return;
    }
    this.activeId = id;
  }

  onStepEnter(id: string) {
    if (this.isCoarsePointer()) return;
    this.activeId = id;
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
