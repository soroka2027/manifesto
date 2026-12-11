import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';

interface ManifestStep {
  id: number;
  titleUk: string;
  titleEn: string;
  /** HTML-safe paragraphs (bold via <strong>) */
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

  /** Which step sheet is open (1–5), or null */
  openStep: number | null = null;

  /** Steps the user has opened at least once */
  completed = new Set<number>();

  /** Full final text view */
  finalOpen = false;

  steps: ManifestStep[] = [
    {
      id: 1,
      titleUk: 'Аполітичність',
      titleEn: 'Apoliticalness',
      bodyUk: [
        'Я довго жила з однією ясною думкою. Її сформулював британський соціолог Ентоні Гіденс:',
        '«Соціологія — дисципліна з украй неоднозначною репутацією. Ті, хто її вивчає, скоріше помруть від нудьги, ніж покинуть геть усе і дертимуться на барикади.»',
        'Для мене ця фраза стала не просто цитатою. Вона висловила те, до чого приходять багато хто з тих, хто серйозно вивчає суспільство.',
        'Барикади не змінюють суті існування суспільства як організації: правлячі і підлеглі. Вони лише замінюють Акторів. У більшості випадків навіть не торкаються справжніх владних сімей і мереж, які залишаються в сутінках.',
        'Ця думка захищала мене від наївного ентузіазму. Вона дозволяла дивитися на політичні цикли без ілюзій. Вона була чесною.',
        'І саме тому вона стала основою моєї аполітичності. Я вважала: якщо глибинна гра майже не змінюється, то немає сенсу витрачати життя на чергову зміну декорацій. Краще розуміти, ніж бігти. Краще бачити механізм, ніж кричати на площі.',
        'Ця позиція довго працювала. Вона давала внутрішню свободу і захист від розчарувань. Аж поки не стала смертельно небезпечною. Бо є моменти, коли навіть істинне розуміння структури перетворюється на виправдання мовчання. І мовчання в такі моменти має свою ціну. Дуже конкретну. Людське життя.'
      ],
      bodyEn: [
        'For a long time I lived with one clear idea. It was formulated by the British sociologist Anthony Giddens:',
        '“Sociology is a discipline with an extremely ambiguous reputation. Those who study it are more likely to die of boredom than to abandon everything and rush to the barricades.”',
        'For me this phrase was not just a quote. It expressed what many who seriously study society eventually arrive at.',
        'Barricades do not change the essence of society as an organization: rulers and the ruled. They only replace the Actors. In most cases they do not even touch the real power families and networks that remain in the shadows.',
        'This idea protected me from naïve enthusiasm. It let me watch political cycles without illusions. It was honest.',
        'And that is why it became the foundation of my apolitical stance. I believed: if the deep game barely changes, there is no point spending a life on another change of scenery. Better to understand than to run. Better to see the mechanism than to shout in the square.',
        'This position worked for a long time. It gave inner freedom and protection from disappointment — until it became lethally dangerous. There are moments when even a true understanding of structure turns into an excuse for silence. And silence in such moments has a price. A very concrete one. Human life.'
      ]
    },
    {
      id: 2,
      titleUk: 'Війна',
      titleEn: 'War',
      bodyUk: [
        'Добігає кінця п’ятий рік війни, 1752 доба широкомасштабної збройної агресії російської федерації проти України.',
        'Для мене, жительки східної України, — це життя між двома стінками, у підвалах, в укриттях, під цілодобовими обстрілами.',
        'Це життя у постійному страху своєї смерті, бо більше страху смерті тих, кого любиш більше за себе і життя яких цінуєш більше за своє.',
        'Це життя із постійним болем від втрат пересічних цивільних громадян — бабусь, дідусів, жінок, чоловіків, хлопчиків та дівчаток, бо сьогодні настала їхня черга бути вбитими.',
        'Люди залишаються у цьому пеклі і гинуть, бо не мають змоги виїхати: бо десь у них немає житла, немає роботи, немає достатньо заощаджень на захмарну оренду, немає сил та здоров’я.'
      ],
      bodyEn: [
        'The fifth year of the war is ending — day 1752 of russia’s full-scale armed aggression against Ukraine.',
        'For me, a resident of eastern Ukraine, this is life between two walls, in basements, in shelters, under round-the-clock shelling.',
        'It is life in constant fear of one’s own death — and even more fear for the death of those you love more than yourself and whose lives you value more than your own.',
        'It is life with constant pain from the loss of ordinary civilians — grandmothers, grandfathers, women, men, boys and girls — because today it was their turn to be killed.',
        'People stay in this hell and die because they cannot leave: somewhere they have no home, no work, not enough savings for unaffordable rent, no strength or health.'
      ]
    },
    {
      id: 3,
      titleUk: 'Топ-корупція',
      titleEn: 'Top corruption',
      bodyUk: ['Текст цього кроку з’явиться незабаром.'],
      bodyEn: ['The text for this step will appear soon.']
    },
    {
      id: 4,
      titleUk: 'Терапія',
      titleEn: 'Therapy',
      bodyUk: ['Текст цього кроку з’явиться незабаром.'],
      bodyEn: ['The text for this step will appear soon.']
    },
    {
      id: 5,
      titleUk: 'Освічена демократія',
      titleEn: 'Educated democracy',
      bodyUk: ['Текст цього кроку з’явиться незабаром.'],
      bodyEn: ['The text for this step will appear soon.']
    }
  ];

  /** Combined final text (steps 1–2 full; 3–5 placeholders for now) */
  finalParagraphsUk: string[] = [
    'Я довго жила з однією ясною думкою. Її сформулював британський соціолог Ентоні Гіденс:',
    '«Соціологія — дисципліна з украй неоднозначною репутацією. Ті, хто її вивчає, скоріше помруть від нудьги, ніж покинуть геть усе і дертимуться на барикади.»',
    'Для мене ця фраза стала не просто цитатою. Вона висловила те, до чого приходять багато хто з тих, хто серйозно вивчає суспільство.',
    'Барикади не змінюють суті існування суспільства як організації: правлячі і підлеглі. Вони лише замінюють Акторів. У більшості випадків навіть не торкаються справжніх владних сімей і мереж, які залишаються в сутінках.',
    'Ця думка захищала мене від наївного ентузіазму. Вона дозволяла дивитися на політичні цикли без ілюзій. Вона була чесною.',
    'І саме тому вона стала основою моєї аполітичності. Я вважала: якщо глибинна гра майже не змінюється, то немає сенсу витрачати життя на чергову зміну декорацій. Краще розуміти, ніж бігти. Краще бачити механізм, ніж кричати на площі.',
    'Ця позиція довго працювала. Вона давала внутрішню свободу і захист від розчарувань. Аж поки не стала смертельно небезпечною. Бо є моменти, коли навіть істинне розуміння структури перетворюється на виправдання мовчання. І мовчання в такі моменти має свою ціну. Дуже конкретну. Людське життя.',
    'Добігає кінця п’ятий рік війни, 1752 доба широкомасштабної збройної агресії російської федерації проти України.',
    'Для мене, жительки східної України, — це життя між двома стінками, у підвалах, в укриттях, під цілодобовими обстрілами.',
    'Це життя у постійному страху своєї смерті, бо більше страху смерті тих, кого любиш більше за себе і життя яких цінуєш більше за своє.',
    'Це життя із постійним болем від втрат пересічних цивільних громадян — бабусь, дідусів, жінок, чоловіків, хлопчиків та дівчаток, бо сьогодні настала їхня черга бути вбитими.',
    'Люди залишаються у цьому пеклі і гинуть, бо не мають змоги виїхати: бо десь у них немає житла, немає роботи, немає достатньо заощаджень на захмарну оренду, немає сил та здоров’я.',
    'Топ-корупція',
    'Терапія',
    'Освічена демократія'
  ];

  finalParagraphsEn: string[] = [
    'For a long time I lived with one clear idea. It was formulated by the British sociologist Anthony Giddens:',
    '“Sociology is a discipline with an extremely ambiguous reputation. Those who study it are more likely to die of boredom than to abandon everything and rush to the barricades.”',
    'For me this phrase was not just a quote. It expressed what many who seriously study society eventually arrive at.',
    'Barricades do not change the essence of society as an organization: rulers and the ruled. They only replace the Actors. In most cases they do not even touch the real power families and networks that remain in the shadows.',
    'This idea protected me from naïve enthusiasm. It let me watch political cycles without illusions. It was honest.',
    'And that is why it became the foundation of my apolitical stance. I believed: if the deep game barely changes, there is no point spending a life on another change of scenery. Better to understand than to run. Better to see the mechanism than to shout in the square.',
    'This position worked for a long time. It gave inner freedom and protection from disappointment — until it became lethally dangerous. There are moments when even a true understanding of structure turns into an excuse for silence. And silence in such moments has a price. A very concrete one. Human life.',
    'The fifth year of the war is ending — day 1752 of russia’s full-scale armed aggression against Ukraine.',
    'For me, a resident of eastern Ukraine, this is life between two walls, in basements, in shelters, under round-the-clock shelling.',
    'It is life in constant fear of one’s own death — and even more fear for the death of those you love more than yourself and whose lives you value more than your own.',
    'It is life with constant pain from the loss of ordinary civilians — grandmothers, grandfathers, women, men, boys and girls — because today it was their turn to be killed.',
    'People stay in this hell and die because they cannot leave: somewhere they have no home, no work, not enough savings for unaffordable rent, no strength or health.',
    'Top corruption',
    'Therapy',
    'Educated democracy'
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
      ? 'Разом, крок за кроком, збираймо фінальний текст маніфесту.'
      : 'Together, step by step, let us assemble the final text of the manifesto.';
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
    if (!this.allStepsDone) return;
    this.finalOpen = true;
    this.openStep = null;
  }

  closeFinal() {
    this.finalOpen = false;
  }

  /** Go to next step from inside a sheet, or close if last */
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
    // Audio will be wired later
  }
}
