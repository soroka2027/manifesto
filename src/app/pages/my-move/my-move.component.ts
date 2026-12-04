import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';

@Component({
  selector: 'app-my-move',
  standalone: true,
  imports: [CommonModule, SidebarComponent],
  templateUrl: './my-move.component.html',
  styleUrls: ['./my-move.component.scss']
})
export class MyMoveComponent {
  currentLang: 'uk' | 'en' = 'uk';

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

  get prompt1() {
    return this.currentLang === 'uk'
      ? 'Покажи зв\'язок і загальні інтереси Мішалова, Арахамії, Удянського щодо відставки Мадяра.'
      : 'Show the connection and shared interests of Mishalov, Arakhamia and Udiansky regarding Madyar’s resignation.';
  }

  get answer1() {
    return this.currentLang === 'uk'
      ? 'Мішалов, Арахамія та Удянський — це не просто випадкові фігури. Вони є елементами одного політично-медійного синдикату. Чутки про відставку «Мадяра» потрібні їм для послаблення позицій командувача СБС, дискредитації його незалежності та, зрештою, для встановлення контролю над технологічним сектором оборони України.'
      : 'Mishalov, Arakhamia and Udiansky are not random figures. They are elements of one political-media syndicate. Rumors about “Madyar’s” resignation serve to weaken the SBS commander’s position, discredit his independence and ultimately gain control over Ukraine’s technological defence sector.';
  }

  get prompt2() {
    return this.currentLang === 'uk'
      ? 'Підсумуй у фінальний текст.'
      : 'Summarize into a final text.';
  }

  get finalLabel() {
    return this.currentLang === 'uk' ? 'Фінальний текст' : 'Final text';
  }
}
