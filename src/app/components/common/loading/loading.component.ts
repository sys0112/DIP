import { Component, HostListener, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { LoadingService } from './loading.service';
import { WindowRefService } from '../../../window-ref.service';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-loading',
  templateUrl: './loading.component.html',
  styleUrls: ['./loading.component.css']
})
export class LoadingComponent implements OnInit{
  show: any = true;
  private scrollEnabled = true;

  constructor(private loadingSvc: LoadingService, private windowRefService: WindowRefService, @Inject(PLATFORM_ID) private platformId: Object) {
    this.show = false;
  }

  @HostListener('window:scroll', ['$event'])
  onScroll(event: Event): void {
    if(isPlatformBrowser(this.platformId)) {
      if (!this.scrollEnabled) {
        this.disableScroll();
      } else {
        this.enableScroll();
      }
    }
  }
  disableScroll() {
    // Get the current page scroll position
    const window = this.windowRefService.nativeWindow;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

    if(isPlatformBrowser(this.platformId)) {
      window.onscroll = function() {
        window.scrollTo(scrollLeft, scrollTop);
      };
    }
  }

  enableScroll() {
    window.onscroll = function() {};
  }

  // Function to enable scrolling
  enableScrolling(): void {
    this.scrollEnabled = true;
  }

  // Function to disable scrolling
  disableScrolling(): void {
    this.scrollEnabled = false;
  }
  ngOnInit (): void {
    if(isPlatformBrowser(this.platformId)) {
      this.loadingSvc.toggle.subscribe(() => {
        this.show = !this.show;
        if(this.show) {
          this.enableScrolling();
        } else {
          this.disableScrolling();
        }
      });
    }
  }

}
