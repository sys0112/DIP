import {Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {ViewerService} from "./viewer.service";
import {AppService} from "./app.service";


/**
 * HTML의 메뉴에 의존됩니다.
 */
export enum MenuType {
  ALL,
  SEARCH,
  MOVE_ANALS
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  @ViewChild('searchInputMenu') searchInputMenu: ElementRef | undefined;
  menuType: MenuType = 0;
  leftMenu: any;

  constructor(private viewerSvc: ViewerService, private appSvc: AppService) {
  }

  ngOnInit(): void {
    this.changeLeftMenuSub();
    this.toggleLeftMenuSub();
  }

  dispMenu(menuType: MenuType, leftMenu: any): any {
    this.menuType = menuType;
    this.leftMenu = leftMenu;
    leftMenu.toggle();
  }

  /**
   * toggle 하지 않고 메뉴를 바꿉니다
   */
  changeLeftMenuSub(): any {
    this.appSvc.appMenuChangeEvent.subscribe(p => {
      this.menuType = p;
    });
  }

  toggleLeftMenuSub(): any {
    this.appSvc.appMenuToggleEvent.subscribe(p => {
      this.leftMenu.toggle();
    });
  }

  flyToThis(): void {
    alert('기능구현 예정');
  }
}
