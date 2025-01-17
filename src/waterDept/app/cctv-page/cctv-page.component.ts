import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-cctv-page',
  template: `
    <video [src]="videoUrl" width="100%" height="auto" controls>
      브라우저가 video 태그를 지원하지 않습니다.
    </video>
  `,
  styleUrls: ['./cctv-page.component.css']
})
export class CctvPageComponent implements OnInit {
  videoUrl: string = '';

  ngOnInit() {
    // 현재 도메인을 가져와서 비디오 URL 생성
    const domain = window.location.origin;
    this.videoUrl = `${domain}/assets/data/video.mp4`;
  }
}
