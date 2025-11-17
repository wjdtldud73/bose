

$(function(){



    AOS.init();


    // 드롭다운
    $("nav").on({
        mouseenter:function(){
            $(".sub_wrap").stop().slideDown(300);
            $(".h_bg").stop().slideDown(100);
            $(".mainmenu .m_tit>a").addClass("enter");
            $(".user,.search span").css({color:"#181818"});
            $("h1 a img").attr('src','./imges/Subway-Logo.png');
        },
        mouseleave:function(){
            $(".sub_wrap").stop().slideUp(100);
            $(".h_bg").stop().slideUp(300);
            $(".mainmenu .m_tit>a").removeClass("enter");
            $(".user,.search span").css({color:"#fff"});
            $("h1 a img").attr('src','./imges/Subway-Logo_white.png');
        }
    })
    $(".mainmenu .m_tit>a").on({
        mouseenter:function(){
            $(this).addClass("active");
        },
        mouseleave:function(){
            $(this).removeClass("active");
        }
    })
    $(".sub_wrap .submenu a").on({
        mouseenter:function(){
            $(this).addClass("active");
        },
        mouseleave:function(){
            $(this).removeClass("active");
            $(this).prev(".m_tit>a").removeClass("active");
        }
    })
    $(".sub_wrap").on({
        mouseenter:function(){
            $(this).prev(".m_tit>a").addClass("active");
        },
        mouseleave:function(){
            $(this).prev(".m_tit>a").removeClass("active");
        }
    })





    // 햄버거메뉴
    $(".ham").on({
        click:function(){
            $(this).hide();
            $(".ham_menu").css({right:"0"})
        }
    })
    $(".ham_menu .ham_close").on({
        click:function(){
            $(".ham").show();
            $(".ham_menu").css({right:"-25rem"})
        }
    })



    


    // 슬라이드
    setInterval(function(){
        $("#hero .s_wrap").animate({marginLeft:"-100%"},function(){
            $("#hero .s_wrap .slide:first").appendTo("#hero .s_wrap");
            $("#hero .s_wrap").css({marginLeft:"0"})
        })
    },2500)




    // 아이템
    $(".swiper-wrapper .swiper-slide").on({
        mouseenter:function(){
            $(this).find(".menu-card").hide()
            $(this).find(".sp_item.active").show()
        },
        mouseleave:function(){
            $(this).find(".menu-card").show()
            $(this).find(".sp_item.active").hide()
        }
    })






    // howto 버튼 슬라이드







    // 이벤트박스 마우스오버
    $(".e_wrap .e_item").on({
        mouseenter:function(){
            $(this).find("p").css({opacity:"1"})
            $(this).find("figure").css({backgroundColor:"#181818"})
        },
        mouseleave:function(){
            $(this).find("p").css({opacity:"0"})
            $(this).find("figure").css({backgroundColor:"#fff"})
        }
    })

    // 반응형 1024일때 이벤트박스 이미지 교체
    $(document).ready(function() {

        function checkWidth() {
          var windowWidth = $(window).width();
    
          if (windowWidth <= 1024) {
            // 768px 이하일 때 (모바일)
            $(".e_wrap .e_item figure .event_1").attr('src', './imges/event_1_tablet.png');
            $(".e_wrap .e_item figure .event_2").attr('src', './imges/event_2_tablet.png');
            $(".e_wrap .e_item figure .event_3").attr('src', './imges/event_3_tablet.png');
          } else {
            // 그 이상일 때 (데스크톱)
            $(".e_wrap .e_item figure .event_1").attr('src', './imges/event_1.png');
            $(".e_wrap .e_item figure .event_2").attr('src', './imges/event_2.png');
            $(".e_wrap .e_item figure .event_3").attr('src', './imges/event_3.png');
          }
        }
    
        checkWidth(); // 페이지 처음 로드 시 체크
        $(window).resize(checkWidth); // 리사이즈할 때도 다시 체크
      });
    


    /////////////////////////////////////////
})