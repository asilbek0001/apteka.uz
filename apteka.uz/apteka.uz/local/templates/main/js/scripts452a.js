/** ********************************************** **
	@Author			Dorin Grigoras
	@Website		www.stepofweb.com
	@Last Update	12:56 AM Friday, February 07, 2014

	TABLE CONTENTS
	-------------------------------
	01. Top Nav
	02. Animate
	03. Superslides
	04. OWL Carousel
	05. Popover
	06. Lightbox
	07. ScrollTo
	08. Parallax
	09. Masonry Filter
	10. Toggle
	11. Background Image

	GOOGLE MAP
	AFTER RESIZE
	COUNT TO
	FITVIDS
	WAIT FOR IMAGES [used by masonry]
*************************************************** **/

$(function() {
  // Handler for .ready() called.
  //add data-toggle atribute for tooltip feature
  $('h3.page-header').find('a').attr('data-toggle','tooltip');
  
  $('.pricing-btn').attr("data-toggle", "modal").attr("data-target", "#myModalPricing");
  $(document).on('click', '.pricing-btn', function(){
      addToModal(this);
    });
});
jQuery(window).ready(function () {
	_topNav();
});
function addToModal(butObj) {
  wantToUse = $("#wantToUse").val();
  additional = $("#additional").val();
  tariff = $.trim($(butObj).closest('.price-table').find('h3').text());
  if(tariff.length > 0){
    $('#myModalPricing textarea').val(wantToUse + tariff + additional);
  }
}
function _topNav() {
	var addActiveClass = false;

	jQuery("#topMain li.dropdown > a, #topMain li.dropdown-submenu > a").bind("click", function(e) {


		if($(window).width() > 979) {
			return;
		}
		e.preventDefault();

		addActiveClass = jQuery(this).parent().hasClass("resp-active");
		jQuery("#topMain").find(".resp-active").removeClass("resp-active");

		if(!addActiveClass) {
			jQuery(this).parents("li").addClass("resp-active");
		}

		return;

	});

	// Mega Menu
	jQuery(document).bind("click", ".mega-menu .dropdown-menu", function(e) {
		e.stopPropagation()
	});


	jQuery(window).scroll(function() {
		topMain(); // on scroll
	});	topMain(); // on load


	window.topNavSmall = false;
	function topMain() {
		var _scrollTop 	= jQuery(document).scrollTop();

//		if(_scrollTop > 0) {
		//jQuery('header#topNav div.nav-main-collapse').addClass('topFix');
		//jQuery('#topNav').stop().animate({ 'height':'60px'},400);
//			jQuery('header#topNav div.nav-main-collapse').stop().animate({ 'margin-top':'0'},400);
//			jQuery('header#topNav button').stop().animate({ 'margin-top':'-6px'},100);
//			jQuery('header#topNav a.logo').stop().animate({ 'line-height':'0', 'margin-top':'-7px'},400);
//			jQuery('#header_shadow').stop().animate({ 'top':'30px'},400);/* just a little visible */
//			window.topNavSmall = true;
//		}

//		if(window.topNavSmall === true && _scrollTop < 3) {
		//jQuery('header#topNav div.nav-main-collapse').removeClass('topFix');
		//jQuery('#topNav').stop().animate({ 'height':'92px'},400);
//			jQuery('header#topNav div.nav-main-collapse').stop().animate({ 'margin-top':'16px'},400);
//			jQuery('header#topNav button').stop().animate({ 'margin-top':'8px'},100);
//			jQuery('header#topNav a.logo').stop().animate({ 'line-height':'50px', 'margin-top':'0'},400);
//			jQuery('#header_shadow').stop().animate({ 'top':'92px'},400);
//			window.topNavSmall = false;
//		}

//		if(jQuery('#topHead').length > 0) {
//			if(_scrollTop > 0) {
//				jQuery('#topHead').addClass('fixed');
//			} else {
//				jQuery('#topHead').removeClass('fixed');
//			}
//		}

	}

	// Fixed header
	(function () {
		var init = function () {
			var $top = $('#topHead');
			var $header = $('#topNav');
			var scrollTop = $(document).scrollTop();
			var $shadow = $('#header_shadow');
			if ($top.outerHeight() < scrollTop && !$header.hasClass('fixed')) {
				$top.css('margin-bottom', $header.outerHeight());
				$header.addClass('fixed');

				// if($(window).width() < 768) {
				// 	$('.top-banner-img img').css({
				// 		position: 'fixed',
				// 		top: '50px',
				// 		zIndex: '99',
				// 		left: '0',
				// 	})
				// }

			} else if ($top.outerHeight() >= scrollTop && $header.hasClass('fixed')) {
				$top.css('margin-bottom', 0);
				$header.removeClass('fixed');
				// if($(window).width() < 768) {
				// 	$('.top-banner-img img').css({
				// 		position: 'static',
				// 		top: 'auto',
				// 		zIndex: 'auto',
				// 		left: 'auto',
				// 	})
				// }
			}

			if ($top.outerHeight() < scrollTop && !$header.hasClass('small')) {
				$header.addClass('small');
				$shadow.fadeOut();
			} else if ($top.outerHeight() >= scrollTop && $header.hasClass('small')) {
				$header.removeClass('small');
				$shadow.fadeIn();
			}
		}
		init();
		$(window).scroll(init);
	})();

	// Top button
	(function () {
		var $topButton = $('#to-top-button');
		var init = function () {
			var scrollTop = $(document).scrollTop();
			if (scrollTop > 200)
				$topButton.fadeIn();
			else
				$topButton.fadeOut();
		}
		$topButton.click(function () {
			$('html,body').animate({ scrollTop: 0 }, 'slow');
		});
		if ($('.comment_fixed').length)
			$topButton.css('bottom', 80);
		setTimeout(()=>{
			init();
		}, 500)

		$(window).scroll(init);
	})();

	// FIxed advert
	(function () {
		var $aside = $('.swipe-aside, #shop > .container > .row > .col-md-3');
		var $ad = $aside.find('.rek');
		var adWidth = $ad.outerWidth();
		var $footer = $('.footer-content');
		var $wrap = null;
		var topOffset = 80;
		var startFooter = 0;

		if (!$ad.length)
			return;

		$(window).scroll(function () {

			if ($aside.hasClass('active')) {
				$ad.css({ position: 'static', width: 'auto' });
				if ($wrap)
					$wrap.css('height', 'auto');
				return;
			}

			var scrollTop = $(document).scrollTop();
			var differenceWithFooter =  $ad.offset().top + $ad.outerHeight() + 50 - $footer.offset().top;
			if (!$ad.data('has-wrap')) {
				$wrap = $ad.wrap('<div>').parent();
				$ad.data('has-wrap', true);
			}

			if (scrollTop + topOffset >= $ad.offset().top && !$ad.hasClass('fixed')) {
				$wrap.height($ad.outerHeight());
				$ad.css({
					width: adWidth,
					position: 'fixed',
					top: topOffset,
					left: $ad.offset().left
				}).addClass('fixed');
			}

			if ($ad.hasClass('fixed') && scrollTop + topOffset <= $wrap.offset().top) {
				$ad.css({ position: 'static'}).removeClass('fixed');
				$wrap.css('height', 'auto');
			}

			if ($ad.hasClass('fixed') && differenceWithFooter > 0) {
				$ad.css({ top: $ad.position().top - differenceWithFooter});
				if (!startFooter)
					startFooter = scrollTop;
			} else if ($ad.hasClass('fixed') && differenceWithFooter <= 0 && startFooter >= scrollTop && $ad.position().top <= topOffset) {
				$ad.css({ top: parseInt($ad.position().top) + parseInt(differenceWithFooter) * -1 });
			}
		})
	})();

	$('body').on('click', '.swipe-aside-button', function() {
		$('.swipe-aside').addClass('active');
		$('html').addClass('shadowed');
	})

	$('html').click(function (e) {
		var $target = $(e.target);
		if (!$target.parents('.swipe-aside:first').length && !$target.hasClass('swipe-aside-button') && !$target.parents('.swipe-aside-button').length) {
			$('.swipe-aside').removeClass('active');
			$('html').removeClass('shadowed');
		}
	})
}

$(document).ready(function(){

	if($(window).width() > 768.98) {
		let blockWidth = $('.medblockline').width()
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

	// Теги для форм выпуска
	if($(window).width() > 768.98) {
		let blockWidth = $('.medblockline').width()
		let tagsWidth = 100

		$('.show-more').hide();
		$(window).on('load resize', function() {
			$('.aptekauz-goods-main__tags a').map((index, item) => {
				tagsWidth += $(item).outerWidth();
				if (tagsWidth + $('.aptekauz-goods-main__tags a').eq(index).width() >= blockWidth) {
					$('.show-more').show();
					$(item).hide()
				}
			})

			tagsWidth = 100
		})

		$('.show-more').click(function() {
			$(this).hide()
			$('.hide-more').show()
			$('.aptekauz-goods-main__tags a').show()
		})

		$('.hide-more').click(function() {

			tagsWidth = 100
			$(this).hide()
			$('.show-more').show()

			$('.aptekauz-goods-main__tags a').map((index, item) => {
				tagsWidth += $(item).outerWidth()
				if (tagsWidth + $('.aptekauz-goods-main__tags a').eq(index).width() >= blockWidth) {
					$(item).hide()
				}
			})

			tagsWidth = 100
		})
	}


})

/**
 * Show / Hide для меню в футере
 * @param that
 * @param id
 */
function toogleFooterMenu(that, id) {
	if (mobileCheck()) {
		if ($(that).find('.fa').hasClass('fa-chevron-down')) {
			$(that).find('.fa').removeClass('fa-chevron-down').addClass('fa-chevron-up');
			$(id).show();
		} else if ($(that).find('.fa').hasClass('fa-chevron-up')) {
			$(that).find('.fa').removeClass('fa-chevron-up').addClass('fa-chevron-down');
			$(id).hide();
		}
	}
}

/**
 * Проверка клиента с телефона ли он сидит
 * @returns {boolean}
 */
window.mobileCheck = function() {
	let check = false;
	(function(a){if(/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(a)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0,4))) check = true;})(navigator.userAgent||navigator.vendor||window.opera);
	return check;
};

/**
 * Новая Карточка клиник в Apteka.uz
 * @returns {boolean}
 */
$('.aptekauz-kliniki__btns .white').click(function(e) {
	e.preventDefault()
	$('.phone-popup-bg').addClass('active')
	$('html').addClass('active')
	$(this).parent().next().addClass('active')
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


$('.aptekauz-kliniki__location span').click(function() {
	$(this).parent().find('.aptekauz-kliniki__location-popup').toggle()
})

$(document).click(function(e) {
	if(!$(e.target).is(".aptekauz-kliniki__location span")) {
		$('.aptekauz-kliniki__location-popup').hide()
	}
})


if($(window).width() < 769) {
	$('.aptekauz-kliniki__location p').click(function() {
		$('.yandex-mobi').fadeIn(400)
	})

	$('.yandex-mobi').click(e => {
		let div = $('ymaps')
		if (!div.is(e.target&& div.has(e.target).length === 0)) {
			$('.yandex-mobi').fadeOut(400)
		}
	})
}
/* Новая Карточка клиник в Apteka.uz -- end */

/* Roll up banner */
$(function () {
	if($('.roll-wrap').length){
		rollHand();
		$(window).scroll(function () {
			rollHand();
		})
	}
});
function rollHand() {
	if (document.body.scrollTop > 150 || document.documentElement.scrollTop > 150) {
		$('.roll-wrap').fadeIn('slow')
	} else {
		$('.roll-wrap').fadeOut('slow')
	}
}
function CloseRoll(_this) {
	$('.roll-wrap').fadeOut(function () {
		$('.roll-wrap').remove();
	});
}

function add2NewTracking(params) {
	// var heightScreen = window.screen.availHeight
	// var widthScreen = window.screen.availWidth
	$.post('/ajax/add2MxpTracking.php', params)
}
