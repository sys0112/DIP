import { Component } from '@angular/core';
import { LocaleService } from '../../../locale.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hamburger',
  templateUrl: './hamburger.component.html',
  styleUrls: ['./hamburger.component.css']
})
export class HamburgerComponent {
  isOpen: boolean = false;
  constructor (private localeService: LocaleService, private route: Router) {
  }

  moveLink (s: string) {
    var splits = location.pathname.split('/');
    for (var i = 0; i < splits.length; i++) {
      if (
        splits[i] === 'en'
        ||
        splits[i] === 'ko'
        ||
        splits[i] === 'ja'
        ||
        splits[i] === 'zh'
        ||
        splits[i] === 'hi'
      ) {
        const movePath = splits[i] + '/' + s;
        this.route.navigate([movePath]);
        return;
      }
    }
    this.route.navigate([s]);
  }
}
