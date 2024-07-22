$(function() {
  $('a').click(function (e) {
    var stringVal = $(this).attr('href')
    if (stringVal.indexOf('#') !== -1) {
      e.preventDefault();
    }
  })

  $(document).on('click', function (e) {
    if (!$(e.target).hasClass('dropdown') && !$(e.target).parents().hasClass('dropdown')) {
      $('.dropdown').removeClass('on')
      $('.dropdown-menu').hide()
      $('.dropdown.no-border').removeClass('outlined')
      $('.dropdown.color').removeClass('outlined')
    }
    //legend
    if (!$(e.target).parents().hasClass('legend')) {
      $('.legend').find('li').removeClass('on')
    }
    // select-time
    if (!$(e.target).hasClass('select-time') && !$(e.target).parents().hasClass('select-time')) {
      $('.select-time').removeClass('on')
    }
    // action button
    if (!$(e.target).hasClass('btn-action')) {
      $('.btn-action').removeClass('on')
    }
    // insight list item
    if (!$(e.target).parents().hasClass('list-insight')) {
      $('.list-insight').children('li').removeClass('on')
    }
    // insight regist button
    if (!$(e.target).hasClass('btn-insight-register')) {
      $('.btn-insight-register').removeClass('on')
    }
    // quick-menu
    if (!$(e.target).hasClass('quick-menu') && !$(e.target).parents().hasClass('quick-menu')) {
      //  $('.quick-menu').find('li').removeClass('on')
    }
  })
  // dropdown
  $('.dropdown').children('.dropdown-toggle').click(function (e) {
    $(this).parent('.dropdown').toggleClass('on')
    if ($(this).parent('.dropdown').hasClass('on')) {
      $('.dropdown-menu').hide()
      $(this).parent('.dropdown').children('.dropdown-menu').css({
        width: $(e.target).outerWidth(),
        left: $(e.target).parent().left,
        top: $(e.target).parent().top + $(e.target).outerHeight(),
      })
      $(this).parent('.dropdown').children('.dropdown-menu').show();
    } else {
      $(this).parent('.dropdown').children('.dropdown-menu').hide();
    }

    if ($(this).parent('.dropdown').hasClass('no-border')) {
      $(this).parent('.dropdown').toggleClass('outlined')
    }
    if ($(this).parent('.dropdown').hasClass('color')) {
      $(this).parent('.dropdown').toggleClass('outlined')
    }
  })
  // collapse
  $('.collapse-call').off().on('click', function () {
    $(this).toggleClass('rotate')
    $(this).parents('.collapse-wrap').find('.collapse').slideToggle(200);
  })
  // menu
  $('.menu').children('li').children('a').on('click', function () {
    $('.menu').children('li').removeClass('on')
    $(this).parent('li').addClass('on')

    var menuID = $(this).attr('href');
    $(menuID).show("slide", {direction: "left"}, 300)

    if ($(this).parent('li').find('.depth-second-wrap').css('display') === 'block') {
      $('.floating-box').animate({left: $('.menu-wrap').width() + $('.depth-second-wrap').width() + 16});
    }
  })
  $('.menu-wrap').find('.close').on('click', function () {
    $('.floating-box').animate({left: $('.menu-wrap').width() + 16});
  })

  // 서브메뉴 접기(슬라이드)
  $('.depth-second-wrap').find('.close').on('click', function () {
    $('.depth-second-wrap').hide("slide", {direction: "left"}, 300);
  })
  // legend
  $('.legend').children('li').on('click', function () {
    $(this).siblings('li').removeClass('on')
    $(this).addClass('on')
  })
  // select-time
  $('.select-time').on('click', function () {
    $(this).addClass('on')
  })
  // action button
  $('.btn-action').on('click', function () {
    $(this).addClass('on')
  })
  // insight list item
  $('.list-insight').find('a').on('click', function () {
    $(this).parent('li').addClass('on')
  })
  // insight regist button
  $('.btn-insight-register').on('click', function () {
    $(this).addClass('on')
  })
  // quick-menu
  $('.quick-menu').find('a').on('click', function () {
    //$('.quick-menu').find('li').removeClass('on')
    //$(this).parent('li').addClass('on')
  })
  // close
  $('.close').on('click', function () {
    if ($(this).hasClass('layer')) {
      $(this).parents('.layer').hide();
    }
  })

  // cctv
  $('.quick-menu').find('.cctv').on('click', function () {
    $('.marker-section').hide();
    $('.marker-section.cctv').show();
  })
  $('.marker-section.cctv').find('.marker').on('click', function () {
    $('.marker-section.cctv').find('.detail-box').show();
  })
  // action
  $('.btn-action').on('click', function () {
    $('.marker-section').hide();
    $('.marker-section.action').show();
  })
  $('.marker-section.action').find('.marker').on('click', function () {
    $('.marker-section.action').find('.detail-box').show();
  })
  // 인사이트 하단 box 버튼
  $('.list-insight-btn').find('button').on('click', function () {
    $('.list-insight-btn').find('button').removeClass('on')
    $(this).addClass('on')
  })

  // quick-menu position
  function elPosition() {
    $('.quick-menu').css('left', $('.side-wrap').offset().left - $('.quick-menu').width() - 16);
    $('.zoom-wrap').css('left', $('.side-wrap').offset().left - $('.zoom-wrap').width() - 16);
    $('.altitude-angle').css('left', $('.side-wrap').offset().left - $('.altitude-angle').width() - 16);
  }

  elPosition()

  // 사이드 패널 접기/펼치기
  $('.wrap-collapse').off().on('click', function () {
    $(this).find('i').toggleClass('rotate')
    if ($(this).find('i').hasClass('rotate')) { // 접기
      $(this).parents('.side-wrap').animate({'right': $(this).parents('.side-wrap').find('.statistics-wrap').width() * -1}, 200, function () {
        $('.quick-menu').animate({left: $(this).offset().left - $('.quick-menu').width() - 16}, 100)
        $('.zoom-wrap').animate({left: $(this).offset().left - $('.zoom-wrap').width() - 16}, 100)
        $('.altitude-angle').animate({left: $(this).offset().left - $('.altitude-angle').width() - 16}, 100)
      });
    } else {                                       // 펼치기
      $(this).parents('.side-wrap').animate({'right': ''}, 200, function () {
        if ($(this).parents('.side-wrap').hasClass('original')) {
          if ($(this).find('i').hasClass('rotate')) {
            // 접기(right)
            $(this).parents('.side-wrap').animate({'right': $(this).parents('.side-wrap').find('.statistics-wrap').width() * -1}, 200, function () {
              $('.quick-menu').animate({left: $(this).offset().left - $('.quick-menu').width() - 16}, 100)
              $('.zoom-wrap').animate({left: $(this).offset().left - $('.zoom-wrap').width() - 16}, 100)
              $('.altitude-angle').animate({left: $(this).offset().left - $('.altitude-angle').width() - 16}, 100)
            });
          } else {
            // 펼치기(left)
            $(this).parents('.side-wrap').animate({'right': ''}, 200, function () {
              $('.quick-menu').animate({left: $(this).offset().left - $('.quick-menu').width() - 16}, 100)
              $('.zoom-wrap').animate({left: $(this).offset().left - $('.zoom-wrap').width() - 16}, 100)
              $('.altitude-angle').animate({left: $(this).offset().left - $('.altitude-angle').width() - 16}, 100)
            });
          }
        } else if ($(this).parents('.side-wrap').hasClass('wide')) {
          // wide 접기
          $('.side-wrap.wide').animate({'right': -1030}, 300);
          $('.side-wrap.original').animate({'right': ''}, 200, function () {
            $('.quick-menu').animate({left: $(this).offset().left - $('.quick-menu').width() - 16}, 100)
            $('.zoom-wrap').animate({left: $(this).offset().left - $('.zoom-wrap').width() - 16}, 100)
            $('.altitude-angle').animate({left: $(this).offset().left - $('.altitude-angle').width() - 16}, 100)
          });
        }
      })
    }
  })
  // chart 클릭 시 "통계자세히 보기" 패널 표시
  // 하단 인사이트 표시
  // 결빙 (지역) 표시
  $('.original').find('.chart').on('click', function () {
    console.log('click')
    $(this).parents('.side-wrap').animate({'right': $(this).parents('.side-wrap').find('.statistics-wrap').width() * -1}, 200); // "통계보기(original)" 접기
    $('.side-wrap.wide').animate({'right': ''}, 200, function () {
      $('.quick-menu').animate({left: $(this).offset().left - $('.quick-menu').width() - 16}, 100)
      $('.zoom-wrap').animate({left: $(this).offset().left - $('.zoom-wrap').width() - 16}, 100)
      $('.altitude-angle').animate({left: $(this).offset().left - $('.altitude-angle').width() - 16}, 100)
    });                                                            // "통계자세히 보기(wide)" 펼치기
    $('.insight-box').show();
    $('.floating-box.freezing').hide();
    $('.floating-box.location').show();
    $('.map-info').hide();
  })

  // "통계자세히 보기" 패널 닫기
  // "통계자세히 보기(wide)" 패널 닫기
  $('.close.panel').on('click', function () {
    $(this).parents('.side-wrap.wide').animate({'right': ($(this).parents('.side-wrap').width() + 30) * -1}, 200); //"통계자세히 보기(wide)" 접기
    $('.side-wrap.original').animate({'right': ''}, 200, function () {
      $('.quick-menu').animate({left: $(this).offset().left - $('.quick-menu').width() - 16}, 100)
      $('.zoom-wrap').animate({left: $(this).offset().left - $('.zoom-wrap').width() - 16}, 100)
      $('.altitude-angle').animate({left: $(this).offset().left - $('.altitude-angle').width() - 16}, 100)
    });                                    // "통계보기(original)" 펼치기                                                        // "통계자세히 보기(wide)" 펼치기
    $('.insight-box').hide();
    $('.floating-box.freezing').show();
    $('.floating-box.location').hide();
    $('.map-info').show();
  });

  // 결빙범례 날짜선택
  $( "#datepicker" ).datepicker({
    dayNamesMin : ['일','월','화','수','목','금','토'],
    monthNames : ['1월','2월','3월','4월','5월','6월','7월','8월','9월','10월','11월','12월'],
    dateFormat : "yy년 mm월 dd일",
    showOtherMonths: true
  });

})
