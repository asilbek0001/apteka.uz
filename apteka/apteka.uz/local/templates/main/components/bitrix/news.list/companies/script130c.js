
//    Review stars
$(function () {
    let markShow = function(mark, el) {
        for (let i = 0; i < Math.trunc(mark); i++) {
            $(el).find('.jq-star').eq(i).find('path').css('fill', 'yellow')
        }
        if(mark - Math.trunc(mark) >= 0.5) {
            $(el).find('.jq-star').eq(Math.trunc(mark)).find('svg path').eq(2).css('fill', 'yellow')
        }
    }
    $('.starReadOnly2').map((index, item) => {
        markShow($(item).data('mark'), item)
    })

    //    POPUP NUMBER
    $('.medinfo-btn-call').click(function(e) {
        e.preventDefault();
        $(this).parents('.meditem-new').find('.phone-popup').addClass('active')
        $('.phone-popup-bg').addClass('active')
        $('html').addClass('active')
    })

    $('.phone-popup-bg').click(e => {
        let div = $(".phone-popup");
        if (!div.is(e.target)
            && div.has(e.target).length === 0) {
            $('.phone-popup-bg').removeClass('active')
            $('.phone-popup').removeClass('active')
            $('html').removeClass('active')
        }
    })
});

