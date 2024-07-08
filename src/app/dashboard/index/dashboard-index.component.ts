import {AfterContentInit, Component, OnInit, ViewChild} from '@angular/core';
import { MediaChange } from '@angular/flex-layout';
import {MatGridList} from '@angular/material/grid-list';
import {BreakpointObserver, Breakpoints} from '@angular/cdk/layout';
import {CrawlingHttpService} from '../crawling-http.service';

@Component({
  selector: 'app-index',
  templateUrl: './dashboard-index.component.html',
  styleUrls: ['./dashboard-index.component.css']
})
export class DashboardIndexComponent implements OnInit {

  cols ? = 0;

  gridByBreakpoint = {
    xl: 4,
    lg: 3,
    md: 3,
    sm: 2,
    xs: 1
  };
  twoCols?: number;

  grid2ByBreakpoint = {
    xl: 2,
    lg: 2,
    md: 2,
    sm: 1,
    xs: 1
  };
  dayCoronaCrawSize = "";
  latestCoronaCrawDay = "";

  constructor(private breakpointObserver: BreakpointObserver, private crawlingHttpSvc: CrawlingHttpService) {
    this.breakpointObserver.observe([
      Breakpoints.XSmall,
      Breakpoints.Small,
      Breakpoints.Medium,
      Breakpoints.Large,
      Breakpoints.XLarge,
    ]).subscribe(result => {
      if (result.matches) {
        if (result.breakpoints[Breakpoints.XSmall]) {
          this.cols = this.gridByBreakpoint.xs;
          this.twoCols = this.grid2ByBreakpoint.xs;
        }
        if (result.breakpoints[Breakpoints.Small]) {
          this.cols = this.gridByBreakpoint.sm;
          this.twoCols = this.grid2ByBreakpoint.sm;
        }
        if (result.breakpoints[Breakpoints.Medium]) {
          this.cols = this.gridByBreakpoint.md;
          this.twoCols = this.grid2ByBreakpoint.md;
        }
        if (result.breakpoints[Breakpoints.Large]) {
          this.cols = this.gridByBreakpoint.lg;
          this.twoCols = this.grid2ByBreakpoint.lg;
        }
        if (result.breakpoints[Breakpoints.XLarge]) {
          this.cols = this.gridByBreakpoint.xl;
          this.twoCols = this.grid2ByBreakpoint.xl;
        }
      }
    });
  }

  ngOnInit(): void {
    this.dayCoronaCrawling();
    this.getLatestCrawlling();
  }

  dayCoronaCrawling(): void {
    this.crawlingHttpSvc.getDayCrawlingData().subscribe(p => {
      this.dayCoronaCrawSize =  p.length + '건';
    });
  }

  getLatestCrawlling(): void {
    this.crawlingHttpSvc.getDayCrawlingData().subscribe(p => {
      this.latestCoronaCrawDay =  p[0].date;
    });
  }
}
