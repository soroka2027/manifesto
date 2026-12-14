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
          <!-- decorations float above layout; logo stays centered -->
          <button
            type="button"
            class="ornament-btn"
            [class.open]="cardOpen"
            (click)="toggleCard($event)"
            [attr.aria-expanded]="cardOpen"
            [attr.aria-label]="lang === 'uk' ? 'Відкрити поштівку-оберіг' : 'Open the protective postcard'">
            <img src="assets/vytynanka.png" alt="" class="ornament-img" />
          </button>

          <div class="logo-circle">
            <img src="assets/logo.png" alt="SOROKA" class="logo-img" />
          </div>

          <span class="season-bell" title="Carol of the Bells / Щедрик" aria-hidden="true">🔔</span>

          <img
            src="assets/snowman.png"
            class="snowman"
            alt=""
            aria-hidden="true" />
        </div>

        <p class="xmas-line">{{ lang === 'uk' ? 'З Різдвом!' : 'Merry Christmas!' }}</p>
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
    this.cardOpen = !this.cardOpen;
  }

  closeCard(event?: Event) {
    event?.stopPropagation();
    this.cardOpen = false;
  }

  @HostListener('document:keydown.escape')
  onEsc() {
    this.cardOpen = false;
  }
}
