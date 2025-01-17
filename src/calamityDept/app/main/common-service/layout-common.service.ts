import { Injectable } from '@angular/core';

declare const $:any;

@Injectable({
  providedIn: 'root'
})
export class LayoutCommonService {

  constructor() { }

  initMain() {
    // cctv팝업 제거
    // $(".marker-section .cctv").hide();
    // 퀵메뉴초기화
    $(".quick-menu").removeClass('on');
    // right패널초기화
    if(!$('#chart-side-btn').find('i').hasClass('rotate')) {
      $('#chart-side-btn').click();
    }
    // 우측 차트 화살표 가리기
    // @ts-ignore
    $('.original').css({'right': 0 - $('.side-wrap').width(), 'z-index' : -9999 });
  }

  initLeftEvent(hideChart: boolean) {
    $('.close.layer.white').click();
    $('#left-side-close').click();
    $('.insight-box').hide();
    if(hideChart) {
      if(!$('#chart-side-btn').find('i').hasClass('rotate')) {
        $('#chart-side-btn').click();
      }
    }
  }

  initChart() {
    // 상세 차트 초기화
    $('.wide').css({'right': '-1040px'});
    if($('#chart-detail-side-btn').find('i').hasClass('rotate')) {
      $('#chart-detail-side-btn').find('i').removeClass('rotate');
    }
    // 일반 차트 표시
    $('.original').css({'z-index': 9999});
    // $('.original').css({'z-index': 9999});
    if($('#chart-side-btn').find('i').hasClass('rotate')) {
      $('#chart-side-btn').click();
    }
    else {
      $('.original').css({'right': '0px'});
    }
  }

}
