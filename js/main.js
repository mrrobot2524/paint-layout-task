$(function () {

  /* 1) body padding-top = header height (чтобы hero не прятался под меню) */
  function setBodyPaddingTop(){
    const h = $('.nav-block').outerHeight() || 0;
    $('body').css('padding-top', h + 'px');
  }
  setBodyPaddingTop();
  $(window).on('resize', setBodyPaddingTop);

  /* 2) smooth scroll */
  $('a[href^="#"]').on('click', function(e){
    const id = $(this).attr('href');
    if(!id || id === '#') return;
    const $target = $(id);
    if(!$target.length) return;

    e.preventDefault();

    const headerH = $('.nav-block').outerHeight() || 0;
    const top = $target.offset().top - headerH - 10;

    $('html, body').stop(true).animate({ scrollTop: top }, 600);

    if($('.navbar-toggler').is(':visible')){
      $('#mainNav').collapse('hide');
    }
  });

  /* 3) Materials toggle overlay (поверх линии) */
  $(".js-toggle").on("click", function () {
    const $btn = $(this);
    const $target = $($btn.data("target"));

    // позиционируем dropdown прямо под блоком кнопок
    const $wrap = $('.materials-ui__lists');
    const offsetTop = 0; // сам контейнер уже ниже ряда иконок
    $target.css({ top: offsetTop + 'px' });

    $(".materials-ui__drop").not($target).stop(true, true).slideUp(250);
    $(".js-toggle").not($btn).removeClass("is-open");

    $btn.toggleClass("is-open");
    $target.stop(true, true).slideToggle(300);
  });

  /* 4) Tariffs currency ₽ / $ */
  const USD_RATE = 70; 

  function formatRUB(n){ return new Intl.NumberFormat('ru-RU').format(n) + ' ₽'; }
  function formatUSD(n){ return '$' + new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(n); }

  function renderCard($card, currency){
    const priceRub = Number($card.data('price-rub')) || 0;
    const oldRub   = Number($card.data('old-price-rub')) || 0;

    if(currency === 'USD'){
      const priceUsd = Math.round(priceRub / USD_RATE);
      const oldUsd = Math.round(oldRub / USD_RATE);
      $card.find('.js-price').text(formatUSD(priceUsd));
      $card.find('.js-old-price').text(oldRub ? formatUSD(oldUsd) : '');
    } else {
      $card.find('.js-price').text(formatRUB(priceRub));
      $card.find('.js-old-price').text(oldRub ? formatRUB(oldRub) : '');
    }
  }

  $('.tcard').each(function(){ renderCard($(this), 'RUB'); });

  $('.tariffs2').on('click', '.cur-btn', function(){
    const $btn = $(this);
    const currency = $btn.data('currency');
    const $card = $btn.closest('.tcard');

    $card.find('.cur-btn').removeClass('is-active');
    $btn.addClass('is-active');

    renderCard($card, currency);
  });

});