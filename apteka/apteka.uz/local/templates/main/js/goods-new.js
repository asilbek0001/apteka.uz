// INPUT
$('.aptekauz-goods-filter__input input').on('input', function() {
    if($(this).val()) {
        $('.aptekauz-goods-filter__input svg').show()
    }
})
$('.aptekauz-goods-filter__input svg').click(function() {
    $(this).hide()
    $('.aptekauz-goods-filter__input input').val('')
})
$('.aptekauz-goods-filter__list').click(function() {
    if($('.aptekauz-goods-filter__list input:checkbox:checked').length > 0) {
        $(this).find('.aptekauz-goods-filter__block-reset').show()
    } else {
        $(this).find('.aptekauz-goods-filter__block-reset').hide()
    }
})
$('.aptekauz-goods-filter__list .aptekauz-goods-filter__block-reset').click(function() {
    $('.aptekauz-goods-filter__list input:checkbox').attr('checked', false)
    $(this).hide()
})
$('.aptekauz-goods-filter__choose-list >div').click(function(e) {
    // e.preventDefault()
    $(this).toggleClass('active')
    if($(this).parents('.aptekauz-goods-filter__choose').find('.active').length > 0) {
        $(this).parents('.aptekauz-goods-filter__choose').find('.aptekauz-goods-filter__block-reset').show()
    } else {
        $(this).parents('.aptekauz-goods-filter__choose').find('.aptekauz-goods-filter__block-reset').hide()
    }
})
$('.aptekauz-goods-filter__choose .aptekauz-goods-filter__block-reset').click(function() {
    $(this).parents('.aptekauz-goods-filter__choose').find('.active').removeClass('active')
    $(this).hide()
})
$('.aptekauz-goods-filter__choose-adv .aptekauz-goods-filter__title span').click(function() {
    $(this).parents('.aptekauz-goods-filter__choose-adv').find('.aptekauz-goods-filter__choose-dropdown').fadeIn(200)
})

$('.aptekauz-goods-filter__choose-dropdown svg').click(function() {
    $(this).parents('.aptekauz-goods-filter__choose-adv').find('.aptekauz-goods-filter__choose-dropdown').fadeOut(200)
})

$('.aptekauz-goods-main__sort-btn').click(function() {
    $('.aptekauz-goods-main__sort-dropdown').css('opacity', '1')
    $('.aptekauz-goods-main__sort-dropdown').css('transform', 'none')
})
$(document).click((e) => {
    if($('.aptekauz-goods-main__sort-dropdown').css('opacity') == 1) {
        let div = $(".aptekauz-goods-main__sort-dropdown");
        if (!div.is(e.target)
            && div.has(e.target).length === 0) {
            $('.aptekauz-goods-main__sort-dropdown').css('opacity', '0')
            $('.aptekauz-goods-main__sort-dropdown').css('transform', 'scale(0)')
        }
    }

})

$('.aptekauz-goods-main__sort-dropdown .title svg').click(() => {
    $('.aptekauz-goods-main__sort-dropdown').css('opacity', '0')
    $('.aptekauz-goods-main__sort-dropdown').css('transform', 'scale(0)')
})

$('.aptekauz-goods-main__sort-dropdown a').click(function() {
    $('.aptekauz-goods-main__sort-dropdown a').removeClass('current')
    $(this).addClass('current')
    $('.aptekauz-goods-main__sort-dropdown').css('opacity', '0')
    $('.aptekauz-goods-main__sort-dropdown').css('transform', 'scale(0)')
    $('.aptekauz-goods-main__sort-btn span').text($(this).text())
})


if($(window).width() > 767.98) {
    let blockWidth = $('.aptekauz-goods-main').width()
    let tagsWidth = 60



    $(window).on('load resize', function() {
        $('.aptekauz-goods-main__tags a').map((index, item) => {
            tagsWidth += $(item).width()
            if(tagsWidth+$('.aptekauz-goods-main__tags a').eq(index+1).width() >= blockWidth) {
                $(item).hide()
            }
        })

        tagsWidth = 60
    })

    $('.show-more').click(function() {
        $(this).hide()
        $('.hide-more').show()
        $('.aptekauz-goods-main__tags a').show()
    })

    $('.hide-more').click(function() {
        $(this).hide()
        $('.show-more').show()

        $('.aptekauz-goods-main__tags a').map((index, item) => {
            tagsWidth += $(item).width()
            if(tagsWidth+$('.aptekauz-goods-main__tags a').eq(index+1).width() >= blockWidth) {
                $(item).hide()
            }
        })

        tagsWidth = 60
    })
}

$('.aptekauz-goods-main__filter-btn').click(function() {
    $('html').css('overflow', 'hidden')
    $('.aptekauz-goods-overlay').fadeIn(200)
    $('.aptekauz-goods-filter__wrap').css('transform', 'none')
})

$('.aptekauz-goods-filter__wrap .aptekauz-goods-filter-title svg').click(function() {
    $('.aptekauz-goods-overlay').fadeOut(200)
    $('.aptekauz-goods-filter__wrap').css('transform', 'translateX(100%)')
    $('html').css('overflow', '')
})


$('.aptekauz-goods-main__category-btn').click(function() {
    $('html').css('overflow', 'hidden')
    $('.aptekauz-goods-overlay').fadeIn(200)
    $('.aptekauz-goods-filter__links').css('transform', 'none')
})

$('.aptekauz-goods-filter__links .aptekauz-goods-filter-title svg').click(function() {
    $('.aptekauz-goods-overlay').fadeOut(200)
    $('.aptekauz-goods-filter__links').css('transform', 'translateX(100%)')
    $('html').css('overflow', '')
})

$('.aptekauz-goods-overlay').click(function() {
    $('.aptekauz-goods-overlay').fadeOut(200)
    $('html').css('overflow', '')
    $('.aptekauz-goods-filter__links').css('transform', 'translateX(100%)')
    $('.aptekauz-goods-filter__wrap').css('transform', 'translateX(100%)')
})



$('.aptekauz-goods-main-card__buy').click(function() {
    $(this).parents('.aptekauz-goods-main-card').find('.numbers-popup').fadeIn(600)
})

$('.numbers-popup__close').click(e => {
    $('.numbers-popup').fadeOut(600)
})


$('.numbers-popup').click(e => {
    let div = $(".numbers-popup__content");
    if (!div.is(e.target)
        && div.has(e.target).length === 0) {
        $('.numbers-popup').fadeOut(600);
    }
})


$('.aptekauz-accordion-item').click(function() {
    if ($(this).hasClass('aptekauz-accordion-item-open')) {
        $('.aptekauz-accordion-item').removeClass('aptekauz-accordion-item-open')
        $(this).removeClass('aptekauz-accordion-item-open')
    } else {
        $('.aptekauz-accordion-item').removeClass('aptekauz-accordion-item-open')
        $(this).addClass('aptekauz-accordion-item-open')
    }

})

$('.aptekauz-goods-filter__reset').click(function(e) {
    e.preventDefault()
    $(this).hide()
    $('.aptekauz-goods-filter__input input').val('')
    $('.aptekauz-goods-filter__price-wrap input').val('')
    $('.aptekauz-goods-filter__list input:checkbox').attr('checked', false)
    $('.aptekauz-goods-filter__choose-list a').removeClass('active')
    $('.aptekauz-goods-filter__block-reset').hide()
    $('.aptekauz-goods-filter__switch .switch input:checkbox').attr('checked', false)
    $('.aptekauz-goods-filter__input svg').hide()
})

$('.aptekauz-goods-filter__side-btn-reset').click(function(e) {
    e.preventDefault()
    $('.aptekauz-goods-filter__side-btns').css('transform', 'translateY(100%)')
    $('.aptekauz-goods-filter__input input').val('')
    $('.aptekauz-goods-filter__price-wrap input').val('')
    $('.aptekauz-goods-filter__list input:checkbox').attr('checked', false)
    $('.aptekauz-goods-filter__choose-list a').removeClass('active')
    $('.aptekauz-goods-filter__block-reset').hide()
    $('.aptekauz-goods-filter__switch .switch input:checkbox').attr('checked', false)
    $('.aptekauz-goods-filter__input svg').hide()
})


$(window).on('load resize', function() {
    if($(window).width() < 1200) {
        $('.aptekauz-goods-filter__reset').remove()
        $('.aptekauz-goods-filter__wrap').click(() => {
            if($('.aptekauz-goods-filter__list input:checkbox:checked').length > 0 ||
                $('.aptekauz-goods-filter__choose').find('.active').length > 0 ||
                $('.aptekauz-goods-filter__switch input:checkbox:checked').length > 0) {
                $('.aptekauz-goods-filter__side-btns').css('transform', 'none')
            } else {
                $('.aptekauz-goods-filter__side-btns').css('transform', 'translateY(100%)')
            }
        })
    } else {
        $('.aptekauz-goods-filter__wrap').click(() => {
            if($('.aptekauz-goods-filter__list input:checkbox:checked').length > 0 ||
                $('.aptekauz-goods-filter__choose').find('.active').length > 0 ||
                $('.aptekauz-goods-filter__switch input:checkbox:checked').length > 0) {
                $('.aptekauz-goods-filter__reset').css('display', 'flex')
            } else {
                $('.aptekauz-goods-filter__reset').hide()
            }
        })
    }
})
