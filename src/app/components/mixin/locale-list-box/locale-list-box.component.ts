import { AfterViewInit, Component, ElementRef, HostListener, OnInit } from '@angular/core';
import { ChevronType } from '../../vector/chevron-icon/chevron-icon.component';
import { TranslateService } from '@ngx-translate/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LocaleService } from 'src/app/locale.service';

@Component({
  selector: 'app-locale-list-box',
  templateUrl: './locale-list-box.component.html',
  styleUrls: ['./locale-list-box.component.css']
})
export class LocaleListBoxComponent implements OnInit, AfterViewInit{

  type = ChevronType.DOWN;
  isActive: boolean = false;
  localeStr: any = '';
  localeDisplayMap: any;

  constructor (private translateService: TranslateService,
               private elementRef: ElementRef,
               private activatedRoute: ActivatedRoute, private route: Router,
               private localeService: LocaleService) {

  }

  ngAfterViewInit(): void {
  }

  toggleType () {
    this.type = this.type === ChevronType.UP ? ChevronType.DOWN : ChevronType.UP;
    setTimeout(() => {this.isActive = !this.isActive;});
  }

  changeLocale (locale: string) {
    this.translateService.use(locale); // 언어 변경
    localStorage.setItem('lang', locale); // 한국어로 설정
    location.href = `/${locale}`;
    // this.localeStr = localeDisplayMap[locale];
    this.isActive = false;
  }

  setLanguage () {
    // borwser url에 lang이 있는지 체크
    const language = this.localeService.initLocale()
    // const lang = localStorage.getItem('lang');
    this.localeStr = localeDisplayMap[language];
  }
  ngOnInit (): void {
    this.setLanguage();
    // map to list
    this.localeDisplayMap =
      Object.entries(localeDisplayMap)
              .map(([key, value]) => ({ key, value }));
  }
  // Detect clicks on the document
  @HostListener('document:click', ['$event'])
  handleClickOutside(event: Event) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      // Click occurred outside the component, close it
      this.isActive = false;
      this.type = ChevronType.DOWN;
    }
  }
}

export const localeType = {
  KO: 'ko',
  EN: 'en',
  JA: 'ja',
  ZH: 'zh',
  RU: 'ru',
  HI: 'hi'
}

// { label: '한국어', value: 'ko' },
// { label: 'EN', value: 'en' },
// { label: '日本語', value: 'ja' },
// { label: '中文', value: 'zh' },
// { label: 'Русский', value: 'ru' },
// // { label: 'हिन्दी', value: 'hi' }
export const localeDisplayMap = {
  [localeType.KO]: '한국어',
  [localeType.EN]: 'English',
  [localeType.JA]: '日本語',
  [localeType.ZH]: '中文',
  [localeType.RU]: 'Русский',
  [localeType.HI]: 'हिन्दी'
}
