(function () {
  'use strict';

  var track = document.querySelector('.mockups-mobile__track');
  var dotsContainer = document.querySelector('.mockups-mobile__dots');
  if (!track || !dotsContainer) return;

  var cards = track.querySelectorAll('.mockup-mobile');
  var count = cards.length;

  // Dot 버튼 생성
  for (var i = 0; i < count; i++) {
    var dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' is-active' : '');
    dot.setAttribute('type', 'button');
    dot.setAttribute('aria-label', '슬라이드 ' + (i + 1));
    dot.addEventListener('click', function (idx) {
      return function () {
        var card = cards[idx];
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
        setActiveDot(idx);
      };
    }(i));
    dotsContainer.appendChild(dot);
  }

  var dots = dotsContainer.querySelectorAll('.dot');

  function setActiveDot(index) {
    dots.forEach(function (d, i) {
      d.classList.toggle('is-active', i === index);
    });
  }

  function updateDotsFromScroll() {
    var scrollLeft = track.scrollLeft;
    var cardWidth = cards[0] ? cards[0].offsetWidth + 16 : 236; // 220 + gap 16
    var index = Math.round(scrollLeft / cardWidth);
    index = Math.max(0, Math.min(index, count - 1));
    setActiveDot(index);
  }

  track.addEventListener('scroll', updateDotsFromScroll);
  window.addEventListener('resize', updateDotsFromScroll);
})();
