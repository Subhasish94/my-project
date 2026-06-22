$(function() {
	$('nav#menu').mmenu();
});

$(document).ready(function() {
	$('nav#menu').data('mmenu').bind('opened', function() {
		$('.hamburger').addClass('is-active');
	});
	$('nav#menu').data('mmenu').bind('closed', function() {
		$('.hamburger').removeClass('is-active');
	});
});
/*===============banner===============*/
var swiper = new Swiper('.home-banner .swiper', {
	slidesPerView: 1,
	effect: 'fade',
	loop: true,
	autoplay: {
		delay: 5000,
		disableOnInteraction: false,
	},
	pagination: {
		el: ".home-banner .swiper-pagination",
		clickable: true,
	},
});
// ==========home-gall==========
var swiper = new Swiper('.home-gal .swiper', {
	slidesPerView: 1,
	spaceBetween: 0,
	loop: true,
	autoplay: {
		delay: 5000,
		disableOnInteraction: false,
	},
	breakpoints: {
		768: {
			slidesPerView: 1,
			spaceBetween: 20,
		},
		992: {
			slidesPerView: 2,
			spaceBetween: 20,
		},
		1200: {
			slidesPerView: 2.5,
			spaceBetween: 40,
		},
		1400: {
			slidesPerView: 2.5,
			spaceBetween: 50,
		},
	},
});
// ================home-pro=============
var swiper = new Swiper('.product-slider .swiper', {
	slidesPerView: 1,
	spaceBetween: 0,
	loop: true,
	autoplay: {
		delay: 50000,
		disableOnInteraction: false,
	},
	navigation: {
        nextEl: ".product-slider .swiper-button-next",
        prevEl: ".product-slider .swiper-button-prev",
      },
	breakpoints: {
		768: {
			slidesPerView: 2,
			spaceBetween: 10,
		},
		992: {
			slidesPerView: 3,
			spaceBetween: 20,
		},
		1200: {
			slidesPerView: 3,
			spaceBetween: 40,
		},
		1400: {
			slidesPerView: 3,
			spaceBetween: 50,
		},
	},
});
// ==========home-gall==========
var swiper = new Swiper('.aanbod-dtl-top .swiper', {
	slidesPerView: 1,
	spaceBetween: 0,
	loop: true,
	centeredSlides: true,
	autoplay: {
		delay: 50000,
		disableOnInteraction: false,
	},
	navigation: {
        nextEl: ".aanbod-dtl-top .swiper-button-next",
        prevEl: ".aanbod-dtl-top .swiper-button-prev",
      },
	breakpoints: {
		768: {
			slidesPerView: 1.3,
			spaceBetween: 10,
		},
		992: {
			slidesPerView: 1.3,
			spaceBetween: 20,
		},
		1200: {
			slidesPerView: 1.5,
			spaceBetween: 40,
		},
		1400: {
			slidesPerView: 1.7,
			spaceBetween: 50,
		},
	},
});