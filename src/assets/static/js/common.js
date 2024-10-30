// 윈도우 리사이즈 이벤트 리스너
window.addEventListener('resize', function () {

  if ($('#side-wrap-original').css('right') === '0px') {  // 차트데이터 활성화시
    $('.quick-menu').animate({left: window.innerWidth - $('.quick-menu').width() - 16 - $('#side-wrap-original').find('.statistics-wrap').width()}, 100);
    $('.zoom-wrap').animate({left: window.innerWidth - $('.zoom-wrap').width() - 16 - $('#side-wrap-original').find('.statistics-wrap').width()}, 100);
    $('.altitude-angle').animate({left: window.innerWidth - $('.altitude-angle').width() - 16 - $('#side-wrap-original').find('.statistics-wrap').width()}, 100);
  }
  else if ($('#side-wrap-wide').css('right') === '0px') {  // 차트상세 데이터 활성화시
    $('.quick-menu').animate({left: window.innerWidth - $('.quick-menu').width() - 16 - $('#side-wrap-wide').find('.statistics-wrap').width()}, 100);
    $('.zoom-wrap').animate({left: window.innerWidth - $('.zoom-wrap').width() - 16 - $('#side-wrap-wide').find('.statistics-wrap').width()}, 100);
    $('.altitude-angle').animate({left: window.innerWidth - $('.altitude-angle').width() - 16 - $('#side-wrap-wide').find('.statistics-wrap').width()}, 100);
  }
  else {
    $('.quick-menu').animate({left: window.innerWidth - $('.quick-menu').width() - 16}, 100);
    $('.zoom-wrap').animate({left: window.innerWidth - $('.zoom-wrap').width() - 16}, 100);
    $('.altitude-angle').animate({left: window.innerWidth - $('.altitude-angle').width() - 16}, 100);
  }
});

$(function () {
  // $('.floating-box.freezing').hide(); // 김선우 추가
  $('a').click(function (e) {
    let stringVal = $(this).attr('href')
    if (stringVal.indexOf('#') !== -1) {
      e.preventDefault();
    }
  });

  $(document).on('click', function (e) {

    if (!$(e.target).hasClass('dropdown') && !$(e.target).parents().hasClass('dropdown')) {
      $('.dropdown').removeClass('on');
      $('.dropdown-menu').hide();
      $('.dropdown.no-border').removeClass('outlined');
      $('.dropdown.color').removeClass('outlined');
    }
    //legend
    //if(!$(e.target).parents().hasClass('legend')){
    //$('.legend').find('li').removeClass('on')
    //}
    // select-time
    if (!$(e.target).hasClass('select-time') && !$(e.target).parents().hasClass('select-time')) {
      $('.select-time').removeClass('on');
    }
    // action button
    // if(!$(e.target).hasClass('btn-action')){
    //   $('.btn-action').removeClass('on')
    // }
    // insight list item
    if (!$(e.target).parents().hasClass('list-insight')) {
      $('.list-insight').children('li').removeClass('on');
    }
    // insight regist button
    if (!$(e.target).hasClass('btn-insight-register')) {
      $('.btn-insight-register').removeClass('on');
    }
    // quick-menu
    if (!$(e.target).hasClass('quick-menu') && !$(e.target).parents().hasClass('quick-menu')) {
      //  $('.quick-menu').find('li').removeClass('on')
    }
    // sns-billboard-notice
    if (!$(e.target).hasClass('sns')) {
      $('.sns').removeClass('on');
    }

    // dropdown 메뉴 토글
    // 앵귤러 컴포넌트로 변경하며 이벤트 먹지않는 문제로 수정
    if (e.target.className === 'dropdown-toggle') {
      $(e.target).parent('.dropdown').toggleClass('on');
      if ($(e.target).parent('.dropdown').hasClass('on')) {
        $('.dropdown-menu').hide();
        $(e.target).parent('.dropdown').children('.dropdown-menu').css({
          width: $(e.target).outerWidth(),
          left: $(e.target).parent().left,
          top: $(e.target).parent().top + $(e.target).outerHeight(),
        })
        $(e.target).parent('.dropdown').children('.dropdown-menu').show();
      } else {
        $(e.target).parent('.dropdown').children('.dropdown-menu').hide();
      }

      if ($(e.target).parent('.dropdown').hasClass('no-border')) {
        $(e.target).parent('.dropdown').toggleClass('outlined')
      }
      if ($(e.target).parent('.dropdown').hasClass('color')) {
        $(e.target).parent('.dropdown').toggleClass('outlined')
      }
    }

    // dropdown 메뉴 닫을시 // 김선우
    if ($(e.target).parent().parent().hasClass('dropdown-menu')) {
      $(e.target).parent().parent('.dropdown-menu').css({'display': 'none'});
      $(e.target).parent().parent('.dropdown-menu').parent('.dropdown').toggleClass('on');
    }

    // quick-menu dropdown-menu // 2022.10.06 (한미화 추가)
    if(!$(e.target).parent().children().is('.quick-dropdown-menu') && !$(e.target).parents().hasClass('quick-dropdown-menu')){
      //$('.quick-menu > ul > li').removeClass('on')
      $('.quick-dropdown-menu').slideUp(200);
    }
  });

  // collapse
  $('.collapse-call').off().on('click', function () {
    $(this).toggleClass('rotate');
    $(this).parents('.collapse-wrap').find('.collapse').slideToggle(200);
  });

  // menu
  $('.menu').children('li').children('a').on('click', function (innerEvent) {
    innerEvent.stopPropagation();
    $('.menu').children('li').removeClass('on')
    $(this).parent('li').addClass('on')

    $('.depth-second-wrap').each(function () {
      $(this).hide("slide", {direction: "left"}, 300);
    });
    let menuID = $(this).attr('href');
    $(menuID).stop().show("slide", {direction: "left"}, 300)

    if ($(this).parent('li').find('.depth-second-wrap').css('display') === 'block') {
      $('.floating-box').animate({left: $('.menu-wrap').width() + $('.depth-second-wrap').width() + 16});
    }
  });

  $('.menu-wrap').find('.close').on('click', function () {
    $('.floating-box').animate({left: $('.menu-wrap').width() + 16});
  });

  // 인사이트 목록
  $('.list-insight').children('li').children('a').on('click', function () {
    $('.list-insight').children('li').removeClass('on');
    $(this).parent('li').addClass('on');
    //$('.floating-box-body .legend-wrap label').text($(this).parent('li').text());
  });

  // 서브메뉴 접기(슬라이드) 2022.10.05 서브메뉴 추가시 중복으로 호출되어 접히지 않는 문제가 발생함 개별로 수정(김선우)
  $('.depth-second-wrap').find('.close').on('click', function () {
    $('.depth-second-wrap').each(function () {
      $(this).hide("slide", {direction: "left"}, 300);
    });
  });
  // $('#traffic').find('.close').on('click', function(){
  //   $('#traffic').hide("slide", { direction: "left" }, 300);
  // })
  // $('#environment').find('.close').on('click', function(){
  //   $('#environment').hide("slide", { direction: "left" }, 300);
  // })
  // legend
  //$('.legend').children('li').on('click', function(){
  // $(this).siblings('li').removeClass('on')
  // $(this).addClass('on')
  //})
  // select-time
  $('.select-time').on('click', function () {
    $(this).addClass('on');
  });
  // action button
  // $('.btn-action').on('click', function(){
  //   $(this).addClass('on')
  // })
  // insight list item
  $('.list-insight').find('a').on('click', function () {
    $(this).parent('li').addClass('on')
  });
  // insight regist button
  $('.btn-insight-register').on('click', function () {
    $(this).addClass('on')
  });
  // quick-menu
  $('.quick-menu').find('a').on('click', function () {
    //$('.quick-menu').find('li').removeClass('on')
    //$(this).parent('li').addClass('on')
  });
  // close
  $('.close').on('click', function () {
    if ($(this).hasClass('layer')) {
      $(this).parents('.layer').hide();
    }
  });

  // cctv
  $('.quick-menu').find('.cctv').on('click', function () {
    $('.marker-section').hide();
    $('.marker-section.cctv').show();
  });
  $('.marker-section.cctv').find('.marker').on('click', function () {
    $('.marker-section.cctv').find('.detail-box').show();
  });
  // action
  // $('.btn-action').on('click', function(){
  //   $('.marker-section').hide();
  //   $('.marker-section.action').show();
  // })
  $('.marker-section.action').find('.marker').on('click', function () {
    $('.marker-section.action').find('.detail-box').show();
  })
  // 인사이트 하단 box 버튼
  $('.list-insight-btn').find('button').on('click', function () {
    $('.list-insight-btn').find('button').removeClass('on');
    $(this).addClass('on');
  });

  // quick-menu position
  function elPosition() {
    $('.original').css({'right': 0 - $('.side-wrap').width(), 'z-index': -9999}); // 김선우 추가
    $('.quick-menu').css('left', $('.side-wrap').offset().left - $('.quick-menu').width() - 50);
    $('.zoom-wrap').css('left', $('.side-wrap').offset().left - $('.zoom-wrap').width() - 50);
    $('.altitude-angle').css('left', $('.side-wrap').offset().left - $('.altitude-angle').width() - 50);
  }

  elPosition();

  // 사이드 패널 접기/펼치기
  $('.wrap-collapse').off().on('click', function () {
    $(this).find('i').toggleClass('rotate')
    //console.log($(this).parents('.side-wrap').hasClass('original')+', '+$(this).parents('.side-wrap').hasClass('wide'));
    if ($(this).parents('.side-wrap').hasClass('original')) {
      if ($(this).find('i').hasClass('rotate')) {
        // 접기(right)
        $(this).parents('.side-wrap').animate({'right': $(this).parents('.side-wrap').find('.statistics-wrap').width() * -1}, 300, function () {
          $('.quick-menu').animate({left: $(this).offset().left - $('.quick-menu').width() - 16}, 0)
          $('.zoom-wrap').animate({left: $(this).offset().left - $('.zoom-wrap').width() - 16}, 0)
          $('.altitude-angle').animate({left: $(this).offset().left - $('.altitude-angle').width() - 16}, 0)
        });
      } else {
        // 펼치기(left)
        $(this).parents('.side-wrap').animate({'right': ''}, 300, function () {
          $('.quick-menu').animate({left: $(this).offset().left - $('.quick-menu').width() - 16}, 0)
          $('.zoom-wrap').animate({left: $(this).offset().left - $('.zoom-wrap').width() - 16}, 0)
          $('.altitude-angle').animate({left: $(this).offset().left - $('.altitude-angle').width() - 16}, 0)
        });
      }
    } else if ($(this).parents('.side-wrap').hasClass('wide')) {
      // 김선우 수정
      if ($(this).find('i').hasClass('rotate')) {
        // 접기(right)
        $(this).parents('.side-wrap').animate({'right': $(this).parents('.side-wrap').find('.statistics-wrap').width() * -1}, 300, function () {
          $('.quick-menu').animate({left: $(this).offset().left - $('.quick-menu').width() - 16}, 0)
          $('.zoom-wrap').animate({left: $(this).offset().left - $('.zoom-wrap').width() - 16}, 0)
          $('.altitude-angle').animate({left: $(this).offset().left - $('.altitude-angle').width() - 16}, 0)
        });
      } else {
        // 펼치기(left)
        $(this).parents('.side-wrap').animate({'right': ''}, 300, function () {
          $('.quick-menu').animate({left: $(this).offset().left - $('.quick-menu').width() - 16}, 0)
          $('.zoom-wrap').animate({left: $(this).offset().left - $('.zoom-wrap').width() - 16}, 0)
          $('.altitude-angle').animate({left: $(this).offset().left - $('.altitude-angle').width() - 16}, 0)
        });
      }
      // wide 접기
      // $('.side-wrap.wide').animate( {'right' : -1030}, 300);
      // $('.side-wrap.original').animate({'right': ''}, 200, function() {
      //   $('.quick-menu').animate({left : $(this).offset().left - $('.quick-menu').width() - 16}, 100)
      //   $('.zoom-wrap').animate({left : $(this).offset().left - $('.zoom-wrap').width() - 16}, 100)
      //   $('.altitude-angle').animate({left : $(this).offset().left - $('.altitude-angle').width() - 16}, 100)
      // });
    }
  })

  // chart 클릭 시 "통계자세히 보기" 패널 표시
  // 하단 인사이트 표시
  // 결빙 (지역) 표시
  $('.original').find('.chart').on('click', function () {

    if($(this).parent().parent().attr('chart-type') == 'freezing') {
      $(this).parents('.side-wrap').animate({'right': $(this).parents('.side-wrap').find('.statistics-wrap').width() * -1}, 300); // "통계보기(original)" 접기
      $('.side-wrap.wide').animate({'right': ''}, 300, function () {
        $('.quick-menu').animate({left: $(this).offset().left - $('.quick-menu').width() - 16}, 0)
        $('.zoom-wrap').animate({left: $(this).offset().left - $('.zoom-wrap').width() - 16}, 0)
        $('.altitude-angle').animate({left: $(this).offset().left - $('.altitude-angle').width() - 16}, 0)
      });                                                            // "통계자세히 보기(wide)" 펼치기
      $('.original').css({'right': 0 - $('.side-wrap').width(), 'z-index': -9999}); // 김선우 추가
      $('#chart-side-btn').children('i').addClass('rotate'); // 김선우 추가
      $('.insight-box').show();

      $('.floating-box.road-freezing').hide();
      $('.floating-box.location').show();

      $('.map-info').hide();
    }
  });

  // "통계자세히 보기(wide)" 패널 닫기
  $('.close.panel').on('click', function () {
    $(this).parents('.side-wrap.wide').animate({'right': ($(this).parents('.side-wrap').width() + 30) * -1}, 300); //"통계자세히 보기(wide)" 접기
    // 김선우 수정
    //   $('.quick-menu').animate({left : $(this).offset().left - $('.quick-menu').width() - 16}, 100)
    //   $('.zoom-wrap').animate({left : $(this).offset().left - $('.zoom-wrap').width() - 16}, 100)
    //   $('.altitude-angle').animate({left : $(this).offset().left - $('.altitude-angle').width() - 16}, 100)
    $('.original').css({'z-index': 5}); // 김선우 추가
    $('#chart-side-btn').click();
    // $('.side-wrap.original').animate({'right': ''}, 200, function() {
    //   $('.quick-menu').animate({left : $(this).offset().left - $('.quick-menu').width() - 16}, 100)
    //   $('.zoom-wrap').animate({left : $(this).offset().left - $('.zoom-wrap').width() - 16}, 100)
    //   $('.altitude-angle').animate({left : $(this).offset().left - $('.altitude-angle').width() - 16}, 100)
    // });                                    // "통계보기(original)" 펼치기                                                        // "통계자세히 보기(wide)" 펼치기
    $('.insight-box').hide();

    $('.floating-box.road-freezing').show();
    $('.floating-box.location').hide();

    $('.map-info').show();
  });

  // 결빙범례 날짜선택
  $("#datepicker").datepicker({
    dayNamesMin: ['일', '월', '화', '수', '목', '금', '토'],
    monthNames: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
    dateFormat: "yy년 mm월 dd일",
    showOtherMonths: true
  });


  // 2022.10.02 한미화 추가
  // 맵 스타일
  $('.list-layer').find('.switch').on('click', function () {
    $(this).toggleClass('on off')
    // $(this).toggleClass('on off')
  });

  // 2022.10.13 김선우 좌측 이벤트 오픈시 충돌로 인하여 주석처리 // 작업필요시 주석 해제후 작업하심 됩니다.
  // menu 선택 시 floating-box 보이기 + detail-box 보이기
  // $('.menu').find('.depth-second-wrap').find('.depth-second').find('a').on('click', function () {
  //   var secondMenuID = $(this).attr('href')
  //   // console.log(secondMenuID);
  //   $('.floating-box').hide()
  //   $(secondMenuID).show()
  //   var detailBoxID = $(this).attr('data-target')
  //   $('.detail-box').hide();
  //   $(detailBoxID).show()
  // })

  // 퀵메뉴 dropdown-menu 보이기
  $('.quick-menu > ul > li > a').on('click', function () {
    //$('.quick-menu > ul > li').removeClass('on')
    //$(this).parent('li').addClass('on')
    if ($(this).parent().children().is('.quick-dropdown-menu')) {
      $('.quick-menu').find('.quick-dropdown-menu').slideUp(200);
      $(this).parent().children('.quick-dropdown-menu').slideDown(200);
    }
  });
});
