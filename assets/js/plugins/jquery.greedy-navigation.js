/*
 * Responsive priority-plus navigation
 * Only collapses links into the mobile hamburger menu when the actual
 * link content genuinely overflows the available navbar width.
 */

var $nav = $('#site-nav');
var $btn = $('#site-nav > .greedy-nav__toggle');
var $vlinks = $('#site-nav .visible-links');
var $vlinks_persist_tail = $vlinks.children('*.persist.tail');
var $hlinks = $('#site-nav .hidden-links');

var breaks = [];

function getLinksContentWidth() {
  var total = 0;
  $vlinks.children().each(function () {
    total += Math.ceil(this.getBoundingClientRect().width);
  });
  return total;
}

function updateNav() {
  if (!$nav.length) return;
  var navWidth = Math.floor($nav[0].getBoundingClientRect().width);
  var btnWidth = $btn.hasClass('hidden') ? 0 : Math.ceil($btn.outerWidth(true)) + 16;
  var availableSpace = navWidth - btnWidth;
  var contentWidth = getLinksContentWidth();

  // Only collapse links when actual link widths exceed available space (mobile)
  if (contentWidth > availableSpace) {
    while (contentWidth > availableSpace && $vlinks.children('*:not(.persist)').length > 0) {
      breaks.push(contentWidth);
      $vlinks.children('*:not(.persist)').last().prependTo($hlinks);
      $btn.removeClass('hidden');
      btnWidth = Math.ceil($btn.outerWidth(true)) + 16;
      availableSpace = navWidth - btnWidth;
      contentWidth = getLinksContentWidth();
    }
  } else {
    // Restore collapsed links as soon as there is room
    while (breaks.length > 0 && availableSpace > breaks[breaks.length - 1]) {
      if ($vlinks_persist_tail.length > 0) {
        $hlinks.children().first().insertBefore($vlinks_persist_tail);
      } else {
        $hlinks.children().first().appendTo($vlinks);
      }
      breaks.pop();
    }

    if (breaks.length < 1) {
      $btn.addClass('hidden');
      $btn.removeClass('close');
      $hlinks.addClass('hidden');
    }
  }

  $btn.attr('count', breaks.length);

  // Keep body/sidebar offset in sync with masthead height
  var mastheadHeight = $('.masthead').outerHeight() || 64;
  $('body').css('padding-top', mastheadHeight + 'px');
  if ($('.author__urls-wrapper button').is(':visible')) {
    $('.sidebar').css('padding-top', '');
  } else {
    $('.sidebar').css('padding-top', mastheadHeight + 'px');
  }
}

$(window).on('resize', function () {
  updateNav();
});
if (window.screen && window.screen.orientation && window.screen.orientation.addEventListener) {
  window.screen.orientation.addEventListener('change', function () {
    updateNav();
  });
}

$btn.on('click', function () {
  $hlinks.toggleClass('hidden');
  $(this).toggleClass('close');
});

updateNav();
