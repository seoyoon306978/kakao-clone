$(document).ready(function () {

    $('.menuli > a').click(function () {
        $(this).parent().toggleClass('black')
        $(this).parent().siblings().removeClass('black')
        if ($(this).parent().hasClass('black') == true) {
            $('.menudark').show()
        } else {
            $('.menudark').hide()
        }
        $(this).parent().find('.submenu').toggle()
        $(this).parent().siblings().find('.submenu').hide()
    })

    $('.limenu').click(function () {
        $(this).find('.ulmenu').toggle()
        $(this).siblings().find('.ulmenu').hide()
    })

    $('.site').click(function () {
        $('.ulmenu7').toggle()
        $('.site i').toggleClass('on')
    })

    // stop 버튼 클릭 시 중지/시작
    $('.stop').click(function () {
        $('.stop').toggleClass('start')
        $('.slide-wrapper2').toggleClass('paused')
    })


    let $slideWrapper = $(".slide-wrapper2");
    let $originalSlides = $slideWrapper.children().clone();
    $slideWrapper.append($originalSlides);

});


