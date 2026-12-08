import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, SidebarComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  currentLang: 'uk' | 'en' = 'uk';

  textUk = {
    p1: 'Мене звати Альона. Я професійний викладач вищої школи, кандидат соціологічних наук, доцент.',
    p2: 'Освіта, професія і сім років у гештальт-терапії сформували мій спосіб бачити світ. Я була переконана, що барикади лише змінюють акторів на сцені, тоді як справжні ляльководи залишаються в тіні. Ця думка давала мені затишну внутрішню свободу, захист від розчарувань і залізне виправдання для моєї аполітичності.',
    p3: 'Війна і топ-корупція під час війни показали мені справжню ціну мого вибору замовчування і бездіяльності. Адже корупція під час війни це вже не тільки про якість нашого життя - наші мізерні зарплати і пенсії, це про самі наші життя в обмін на казкове і миттєве збагачення топ-корупціонерів.',
    p4a: 'Мій маніфест',
    p4b: ' і цей застосунок це початок нового досвіду активного громадянства із усвідомленим вибором своєї політичної позиції.',
    p4c: 'Мій вибір - освічена демократія, в якій кожен громадянин є дотичний до влади, тому що володіє дієвими інструментами контролю і впливу.',
    p5: 'Читайте. Думайте. Відчувайте. Обирайте. Дійте.'
  };

  textEn = {
    p1: 'My name is Alyona. I am a professional higher-education lecturer, Candidate of Sociological Sciences, Associate Professor.',
    p2: 'Education, profession, and seven years in Gestalt therapy shaped how I see the world. I was convinced that barricades only change the actors on stage, while the real puppeteers stay in the shadows. That idea gave me a quiet inner freedom, protection from disappointment, and an iron excuse for my apolitical stance.',
    p3: 'War and top-level corruption during the war showed me the real price of my choice to stay silent and inactive. Corruption in wartime is no longer only about the quality of our lives — our meagre salaries and pensions; it is about our very lives, traded for the fairy-tale, instant enrichment of top corrupt officials.',
    p4a: 'My manifesto',
    p4b: ' and this app are the start of a new experience of active citizenship with a conscious choice of political position.',
    p4c: 'My choice is an educated democracy, in which every citizen is connected to power because they hold real tools of control and influence.',
    p5: 'Read. Think. Feel. Choose. Act.'
  };

  get t() {
    return this.currentLang === 'uk' ? this.textUk : this.textEn;
  }

  switchLang(lang: 'uk' | 'en') {
    this.currentLang = lang;
  }
}
