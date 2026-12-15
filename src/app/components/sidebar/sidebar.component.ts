import { Component, EventEmitter, Input, Output, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <aside class="sidebar">
      <nav class="mobile-nav">
        @for (item of menuItems; track item.path) {
          <a
            [routerLink]="item.path"
            routerLinkActive="active"
            [routerLinkActiveOptions]="item.exact ? { exact: true } : { exact: false }"
            class="mobile-nav-link">
            {{ lang === 'uk' ? item.labelUk : item.labelEn }}
          </a>
        }
      </nav>

      <div class="lang-switch">
        <button type="button" [class.active]="lang === 'uk'" (click)="langChange.emit('uk')">ua</button>
        <span class="sep">|</span>
        <button type="button" [class.active]="lang === 'en'" (click)="langChange.emit('en')">eng</button>
      </div>

      <div class="brand-block">
        <div class="logo-stage">
          <div class="logo-circle">
            <img src="assets/logo.png" alt="SOROKA" class="logo-img" />
          </div>
          <span class="season-bell" title="Carol of the Bells / Щедрик" aria-hidden="true">🔔</span>
        </div>

        <div class="xmas-row">
          <!-- Desktop: far left, same line as greeting (overlay) -->
          <button
            type="button"
            class="deco-btn deco-bird deco-desktop"
            [class.open]="cardOpen"
            (click)="toggleCard($event)"
            (mouseenter)="onBirdEnter()"
            (mouseleave)="onBirdLeave()"
            [attr.aria-expanded]="cardOpen"
            [attr.aria-label]="lang === 'uk' ? 'Відкрити поштівку-оберіг' : 'Open the protective postcard'">
            <img src="assets/vytynanka.png" alt="" />
          </button>

          @if (hoverTip && !cardOpen) {
            <div class="bird-hover-tip deco-desktop" (mouseenter)="onTipEnter()" (mouseleave)="onBirdLeave()">
              <img
                src="assets/poshtivka-card.jpg"
                class="bird-hover-img"
                [attr.alt]="lang === 'uk' ? 'Поштівка' : 'Postcard'" />
              <a
                class="poshtivka-btn tip-btn"
                href="https://poshtivka.com/"
                target="_blank"
                rel="noopener noreferrer"
                (click)="$event.stopPropagation()">
                {{ lang === 'uk' ? 'Написати листівку' : 'Write a postcard' }}
              </a>
            </div>
          }

          <!-- Mobile bird -->
          <button
            type="button"
            class="deco-btn deco-bird deco-mobile"
            [class.open]="cardOpen"
            (click)="toggleCard($event)"
            [attr.aria-expanded]="cardOpen"
            [attr.aria-label]="lang === 'uk' ? 'Відкрити поштівку-оберіг' : 'Open the protective postcard'">
            <img src="assets/vytynanka.png" alt="" />
          </button>

          <p class="xmas-line">
            {{ lang === 'uk' ? 'З Різдвом!' : 'Merry Christmas!' }}
            <!-- Desktop snowman right after ! -->
            <img src="assets/snowman.png" class="deco-snowman deco-desktop" alt="" aria-hidden="true" />
          </p>

          <img src="assets/snowman.png" class="deco-snowman deco-mobile" alt="" aria-hidden="true" />
        </div>
      </div>

      <nav class="desktop-menu">
        @for (item of menuItems; track item.path) {
          <a
            [routerLink]="item.path"
            routerLinkActive="active"
            [routerLinkActiveOptions]="item.exact ? { exact: true } : { exact: false }"
            class="menu-link">
            {{ lang === 'uk' ? item.labelUk : item.labelEn }}
          </a>
        }
      </nav>
    </aside>

    @if (cardOpen) {
      <div class="postcard-overlay" (click)="closeCard()" role="presentation">
        <div
          class="postcard-panel"
          role="dialog"
          [attr.aria-label]="lang === 'uk' ? 'Моя поштівка' : 'My postcard'"
          (click)="$event.stopPropagation()">
          <button
            type="button"
            class="postcard-close"
            (click)="closeCard($event)"
            [attr.aria-label]="lang === 'uk' ? 'Закрити' : 'Close'">
            ×
          </button>
          <img
            src="assets/poshtivka-card.jpg"
            class="postcard-img"
            [attr.alt]="lang === 'uk' ? 'Поштівка для Українського Воїна' : 'Postcard for a Ukrainian warrior'" />
          <a
            class="poshtivka-btn"
            href="https://poshtivka.com/"
            target="_blank"
            rel="noopener noreferrer">
            {{ lang === 'uk' ? 'Написати листівку' : 'Write a postcard' }}
          </a>
        </div>
      </div>
    }
  `,
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  @Input() lang: 'uk' | 'en' = 'uk';
  @Output() langChange = new EventEmitter<'uk' | 'en'>();

  cardOpen = false;
  hoverTip = false;
  private tipTimer: ReturnType<typeof setTimeout> | null = null;

  menuItems = [
    { path: '/', labelUk: 'Головна', labelEn: 'Home', exact: true },
    { path: '/manifest', labelUk: 'Маніфест', labelEn: 'Manifesto', exact: false },
    { path: '/my-move', labelUk: 'Мій хід', labelEn: 'My Move', exact: false },
    { path: '/behind-scenes', labelUk: 'За лаштунками', labelEn: 'Behind the Scenes', exact: false },
    { path: '/about', labelUk: 'Про автора', labelEn: 'About the Author', exact: false },
    { path: '/infospace', labelUk: 'Інфопростір', labelEn: 'Infospace', exact: false },
    { path: '/visualization', labelUk: 'Візуалізація', labelEn: 'Visualization', exact: false }
  ];

  toggleCard(event: Event) {
    event.stopPropagation();
    this.hoverTip = false;
    this.cardOpen = !this.cardOpen;
  }

  closeCard(event?: Event) {
    event?.stopPropagation();
    this.cardOpen = false;
  }

  onBirdEnter() {
    if (this.cardOpen) return;
    if (this.tipTimer) clearTimeout(this.tipTimer);
    this.hoverTip = true;
  }

  onTipEnter() {
    if (this.tipTimer) clearTimeout(this.tipTimer);
    this.hoverTip = true;
  }

  onBirdLeave() {
    if (this.tipTimer) clearTimeout(this.tipTimer);
    this.tipTimer = setTimeout(() => {
      this.hoverTip = false;
    }, 180);
  }

  @HostListener('document:keydown.escape')
  onEsc() {
    this.cardOpen = false;
    this.hoverTip = false;
  }
}
