import { Component, Inject, Input, NgZone, OnInit, PLATFORM_ID } from '@angular/core';
import { AnimationOptions } from 'ngx-lottie';
import { AnimationItem } from 'ngx-lottie/lib/symbols';
import { LottiService } from './lotti.service';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-lotti',
  templateUrl: './lotti.component.html',
  styleUrls: ['./lotti.component.css']
})
export class LottiComponent implements OnInit{
  show = false;
  @Input()
  path = './assets/animation.json';
  @Input()
  loop = true;

  options: AnimationOptions = {};
  constructor(private lottiSvc: LottiService, @Inject(PLATFORM_ID) private platformId: string) {
  }


  animationCreated(animationItem: AnimationItem): void {
    if(isPlatformBrowser(this.platformId)) {
      console.log(animationItem);
    }

  }

  ngOnInit (): void {
    if(isPlatformBrowser(this.platformId)) {
      this.options = {
        path: this.path,
        loop: this.loop
      }
      this.lottiSvc.toggle.subscribe(() => {
        this.show = !this.show;
      });
    }
  }

  onLoopComplete () {
    if (isPlatformBrowser(this.platformId)) {
      NgZone.assertNotInAngularZone();
      console.log(NgZone.isInAngularZone()); // false
    }
  }
}
