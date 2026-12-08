/* =========================================================
   냉장고 속 디저트 클래스 — 인터랙션 (jQuery)
   1) 재료 데이터 + 일러스트(SVG)
   2) 디저트(회차) 데이터
   3) 냉장고 채우기 / 일정표 채우기
   4) 담기 · 되돌리기 · 다시 고르기
   5) 바구니 판단 → 결과 카드 (이름 → 레시피 → 일시·장소)
   6) 첫 화면 등장 모션
   ========================================================= */

/* ---------- 1) 재료 ---------- */
var S = 'stroke="#2B2320" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';

var INGREDIENTS = {
  milk: { ko: '우유', en: 'Milk', shelf: 0, svg:
    '<path d="M32 34 L50 16 L68 34 V90 H32 Z" fill="#FFFCF5" ' + S + '/>' +
    '<path d="M32 34 H68" ' + S + '/>' +
    '<rect x="32" y="52" width="36" height="20" fill="#8DB5DE" ' + S + '/>' +
    '<path d="M44 16 H56 V8 H44 Z" fill="#8DB5DE" ' + S + '/>' },
  cream: { ko: '생크림', en: 'Cream', shelf: 0, svg:
    '<path d="M36 40 L50 26 L64 40 V88 H36 Z" fill="#FFFCF5" ' + S + '/>' +
    '<path d="M36 40 H64" ' + S + '/>' +
    '<path d="M36 58 Q43 52 50 58 T64 58 V72 H36 Z" fill="#F2C3D0" ' + S + '/>' },
  butter: { ko: '버터', en: 'Butter', shelf: 1, svg:
    '<path d="M18 50 L60 36 L84 50 L42 64 Z" fill="#FBE6A0" ' + S + '/>' +
    '<path d="M18 50 V70 L42 84 V64 Z" fill="#F6D36B" ' + S + '/>' +
    '<path d="M42 64 L84 50 V70 L42 84 Z" fill="#EBC24F" ' + S + '/>' +
    '<path d="M18 50 L42 64 L60 58 L36 44 Z" fill="#FFFCF5" ' + S + '/>' },
  egg: { ko: '계란', en: 'Egg', shelf: 1, svg:
    '<path d="M50 14 C30 14 22 46 22 60 C22 78 34 90 50 90 C66 90 78 78 78 60 C78 46 70 14 50 14 Z" fill="#FFF3DF" ' + S + '/>' +
    '<path d="M36 40 C38 32 42 26 46 24" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>' },
  strawberry: { ko: '딸기', en: 'Strawberry', shelf: 2, svg:
    '<path d="M22 38 C22 30 34 28 50 28 C66 28 78 30 78 38 C78 62 60 88 50 88 C40 88 22 62 22 38 Z" fill="#E04B45" ' + S + '/>' +
    '<path d="M32 30 L40 16 L48 28 L56 14 L62 28 L72 22 L68 34 Z" fill="#7DB07A" ' + S + '/>' +
    '<g fill="#FFE9A8"><ellipse cx="38" cy="48" rx="2" ry="3"/><ellipse cx="52" cy="46" rx="2" ry="3"/><ellipse cx="64" cy="50" rx="2" ry="3"/><ellipse cx="44" cy="62" rx="2" ry="3"/><ellipse cx="58" cy="64" rx="2" ry="3"/><ellipse cx="51" cy="77" rx="2" ry="3"/></g>' },
  chocolate: { ko: '초콜릿', en: 'Chocolate', shelf: 2, svg:
    '<rect x="22" y="16" width="56" height="72" rx="4" fill="#6B4130" ' + S + '/>' +
    '<path d="M22 30 H78 M22 44 H78 M50 16 V44" stroke="#4A2C20" stroke-width="3"/>' +
    '<path d="M22 52 H78 V88 H22 Z" fill="#D9502F" ' + S + '/>' +
    '<path d="M22 52 L34 46 L46 52 L58 46 L70 52 L78 48" fill="none" ' + S + '/>' },
  sugar: { ko: '슈가파우더', en: 'Icing sugar', shelf: 9, svg:
    '<rect x="26" y="22" width="48" height="66" rx="6" fill="#FFF7F3" ' + S + '/>' },
  cocoa: { ko: '코코아파우더', en: 'Cocoa powder', shelf: 9, svg:
    '<rect x="24" y="36" width="52" height="50" rx="8" fill="#F7B6C4" ' + S + '/>' },
  almond: { ko: '아몬드가루', en: 'Almond flour', shelf: 3, svg:
    '<path d="M26 28 L74 28 L80 90 L20 90 Z" fill="#D9B98A" ' + S + '/>' +
    '<path d="M26 28 L30 18 L70 18 L74 28" fill="#C9A673" ' + S + '/>' +
    '<path d="M50 44 C60 50 62 66 50 76 C38 66 40 50 50 44 Z" fill="#A86E3F" ' + S + '/>' },
  vanilla: { ko: '바닐라 익스트랙', en: 'Vanilla extract', shelf: 3, svg:
    '<path d="M24 86 C30 60 44 34 72 14" fill="none" stroke="#2B2320" stroke-width="10" stroke-linecap="round"/>' +
    '<path d="M24 86 C30 60 44 34 72 14" fill="none" stroke="#4B3324" stroke-width="5" stroke-linecap="round"/>' +
    '<g transform="translate(66 64)"><circle r="6" fill="#F6D36B" ' + S + '/>' +
    '<path d="M0 -6 C-6 -20 6 -20 0 -6 M6 0 C20 -6 20 6 6 0 M0 6 C6 20 -6 20 0 6 M-6 0 C-20 6 -20 -6 -6 0" fill="#FFFCF5" ' + S + '/></g>' }
};

// 재료·디저트·바구니 그림: img 폴더의 PNG (피그마 AI로 생성한 파스텔 스티커 그림체, 2026-12-08).
// 같은 이름의 SVG는 Claude가 코드로 그린 이전 버전. IMG_EXT를 'svg'로 바꾸면 그 그림으로 돌아감. 그보다 전 그림은 img-old 폴더.
// 나중에 사진으로 바꿀 때는 IMG_EXT를 'png'로 바꾸고 img/재료id.png 파일을 넣으면 됨.
// 이미지가 없으면 아래 SVG 그림으로 대신 그림.
var IMG_EXT = 'png';
function svgOf(id) {
  return '<img class="ing-img" src="img/' + id + '.' + IMG_EXT + '" alt="" draggable="false" ' +
         'onerror="this.outerHTML=svgFallback(\'' + id + '\')">';
}
function svgFallback(id) {
  return '<svg class="ing-img" viewBox="0 0 100 100" aria-hidden="true">' + INGREDIENTS[id].svg + '</svg>';
}

/* 화면 맞춤: 1440×900 포스터를 창 크기에 맞게 확대·축소 */
var stageScale = 1;
function fitStage() {
  var W = 1440, H = 900;
  stageScale = Math.min($(window).width() / W, $(window).height() / H);
  $('#stage').css({ transform: 'scale(' + stageScale + ')' });
}

/* ---------- 2) 디저트 = 회차 ---------- */
var DESSERTS = [
  { no: '01', date: '01.09', day: 'SAT', name: '아이싱 버터쿠키', en: 'Iced Butter Cookie', img: 'd-cookie',
    ings: ['butter', 'egg', 'sugar'],
    steps: ['실온 버터를 크림처럼 부드럽게 푼다', '슈가파우더와 계란을 나눠 넣고 섞는다', '박력분을 넣고 반죽해 30분 쉬게 한다', '밀어 펴 동그란 틀로 찍고 굽는다', '식힌 쿠키에 하트 모양 아이싱을 짠다'] },
  { no: '02', date: '01.16', day: 'SAT', name: '브라운버터 휘낭시에', en: 'Brown Butter Financier', img: 'd-financier',
    ings: ['butter', 'egg', 'almond'],
    steps: ['버터를 갈색이 날 때까지 끓여 거른다', '흰자에 설탕을 넣고 가볍게 푼다', '아몬드가루·박력분을 체 쳐 섞는다', '브라운버터를 넣고 반죽을 쉬게 한다', '금괴 틀에 채워 노릇하게 굽는다'] },
  { no: '03', date: '01.23', day: 'SAT', name: '딸기 스콘', en: 'Strawberry Scone', img: 'd-scone',
    ings: ['butter', 'milk', 'strawberry'],
    steps: ['박력분·설탕·베이킹파우더를 섞는다', '차가운 버터를 넣고 손으로 비빈다', '우유와 딸기를 넣어 가볍게 뭉친다', '도톰하게 펴서 동그란 틀로 찍어 낸다', '우유를 바르고 노릇하게 굽는다'] },
  { no: '04', date: '01.30', day: 'SAT', name: '캐릭터 컵케이크', en: 'Character Cupcake', img: 'd-cupcake',
    ings: ['egg', 'cream', 'vanilla'],
    steps: ['계란·설탕을 거품 내고 바닐라 익스트랙을 넣는다', '가루를 섞어 컵에 붓고 굽는다', '생크림을 단단하게 휘핑한다', '크림을 나눠 분홍·흰색으로 물들인다', '짤주머니로 동물 귀를 짜 올린다'] },
  { no: '05', date: '02.06', day: 'SAT', name: '생초콜릿', en: 'Nama Chocolate', img: 'd-nama',
    ings: ['chocolate', 'cream', 'cocoa'],
    steps: ['생크림을 냄비에 따뜻하게 데운다', '잘게 썬 초콜릿에 붓고 1분 기다린다', '가운데부터 저어 매끈하게 녹인다', '틀에 부어 냉장고에서 굳힌다', '네모나게 잘라 코코아파우더를 뿌린다'] }
];

var PLACE = '베이킹 스튜디오 오븐룸 2층';
var TIME = '14:00–16:30';
var MAX_ITEMS = 3;   // 바구니에는 재료 3개까지

var basket = [];        // 담긴 재료 id 순서대로
var activeTab = 0;      // 결과 카드가 2장 이상일 때 보고 있는 카드
var revealTimers = [];

$(function () {

  /* ---------- 3) 냉장고와 일정표 채우기 ---------- */
  // 가구 그림(도트 261×378칸, 화면에서 2배) 위에서 재료가 서 있을 자리: [가운데 x, 바닥 y, 칸]
  // 2026-12-09 03:00: 예전 직접 찍은 가구(연핑크·칸 높이 맞춤)를 바구니와 같은 1칸=3px로 (furn5/). 좌표는 예전 2px 칸 기준 그대로
  var SLOT = {   // 03:05 가로로 48px 넓힌 그림 기준 (2px 칸 좌표), 재료 간격 46칸 / 03:10 선반 아래로·바닥 깊게 → y 112·276·348
    milk: [96, 112, 'cold'], cream: [142, 112, 'cold'], butter: [188, 112, 'cold'],   // 냉장고 위 칸(유리 선반)
    egg: [118, 171, 'cold'], strawberry: [166, 171, 'cold'],                         // 냉장고 아래 칸
    sugar: [96, 276, 'room'], cocoa: [142, 276, 'room'], vanilla: [188, 276, 'room'], // 협탁 위 칸
    chocolate: [118, 348, 'room'], almond: [166, 348, 'room']                        // 협탁 아래 칸
  };
  var FX = 2, FY = 2;
  $.each(INGREDIENTS, function (id, it) {
    var $btn = $('<button type="button" class="ing"></button>')
      .attr('data-id', id)
      .addClass(SLOT[id][2])
      .css({ left: SLOT[id][0] * FX, top: SLOT[id][1] * FY - 78 })
      .html(svgOf(id) + '<span class="ing-name">' + it.ko + '</span><span class="ing-en">' + it.en + '</span>');
    $('#fridge').append($btn);
  });

  var $tbody = $('#schedule tbody');
  $.each(DESSERTS, function (i, d) {
    $tbody.append(
      '<tr data-i="' + i + '"><td class="no">' + d.no + '</td>' +
      '<td class="date">' + d.date + ' ' + d.day + '</td>' +
      '<td class="name">' + d.name + '</td></tr>'
    );
  });

  /* ---------- 4) 담기 ---------- */
  var justDragged = false;
  $('#fridge').on('click', '.ing', function () {
    if (justDragged) { justDragged = false; return; }
    var $ing = $(this), id = $ing.data('id');
    if ($ing.hasClass('taken') || basket.length >= MAX_ITEMS) return;

    $ing.addClass('taken');
    flyToBasket($ing, id);
  });

  // 끌어다 놓기: 재료를 집어 바구니 위에서 놓으면 담김, 다른 곳에 놓으면 제자리로
  $('#fridge').on('pointerdown', '.ing', function (e) {
    var $ing = $(this), id = $ing.data('id');
    if ($ing.hasClass('taken') || basket.length >= MAX_ITEMS) return;
    var sx = e.pageX, sy = e.pageY, $ghost = null;
    var $stage = $('#stage'), $area = $('#basketArea');

    function toStage(px, py) {
      var o = $stage.offset();
      return { left: (px - o.left) / stageScale - 43, top: (py - o.top) / stageScale - 50 };
    }
    function overBasket(px, py) {
      var o = $area.offset(), w = $area.outerWidth() * stageScale, h = $area.outerHeight() * stageScale;
      return px > o.left && px < o.left + w && py > o.top && py < o.top + h;
    }
    $(document).on('pointermove.drag', function (ev) {
      if (!$ghost && Math.abs(ev.pageX - sx) + Math.abs(ev.pageY - sy) < 8) return;
      if (!$ghost) {
        $ghost = $('<div class="drag-ghost"></div>').html(svgOf(id)).appendTo($stage);
        $ing.addClass('dragging');
      }
      $ghost.css(toStage(ev.pageX, ev.pageY));
      $area.toggleClass('drop-ready', overBasket(ev.pageX, ev.pageY));
    });
    $(document).one('pointerup.drag', function (ev) {
      $(document).off('pointermove.drag');
      $area.removeClass('drop-ready');
      if (!$ghost) return;                       // 끌지 않았으면 클릭으로 처리
      justDragged = true;
      setTimeout(function () { justDragged = false; }, 50);
      var pos = { left: parseFloat($ghost.css('left')), top: parseFloat($ghost.css('top')) };
      $ing.removeClass('dragging');
      if (overBasket(ev.pageX, ev.pageY)) {
        $ghost.remove();
        $ing.addClass('taken');
        flyToBasket($ing, id, pos);
      } else {
        // 제자리로 돌아감
        var home = $ing.find('.ing-img').offset(), o = $stage.offset();
        $ghost.animate({ left: (home.left - o.left) / stageScale, top: (home.top - o.top) / stageScale }, 260, function () { $ghost.remove(); });
      }
    });
  });

  // 바구니 속 재료를 누르면 냉장고로 돌아감
  $('#basketItems').on('click', '.b-item', function () {
    var id = $(this).data('id');
    $(this).remove();
    basket = $.grep(basket, function (x) { return x !== id; });
    $('.ing[data-id="' + id + '"]').removeClass('taken');
    update();
  });

  // 다시 고르기
  $('#resetBtn').on('click', function () {
    basket = [];
    $('#basketItems').empty();
    $('.ing').removeClass('taken');
    update();
  });

  // 배경에 천천히 내리는 도트 눈
  for (var f = 0; f < 34; f++) {
    var size = [4, 4, 6, 8][f % 4];
    $('<i class="flake"></i>').css({
      left: Math.round(Math.random() * 1440), width: size, height: size,
      animationDuration: (9 + Math.random() * 9).toFixed(1) + 's',
      animationDelay: (-Math.random() * 18).toFixed(1) + 's',
      '--sway': Math.round(Math.random() * 60 - 30) + 'px'
    }).appendTo('#snowfall');
  }

  // 결과 카드가 여러 장일 때 넘겨 보기
  $('#cardTabs').on('click', 'button', function () {
    activeTab = $(this).data('tab');
    update(true);
  });

  /* 재료가 냉장고에서 바구니로 포물선을 그리며 날아감 */
  function flyToBasket($ing, id, fromPos) {
    var $stage = $('#stage');
    var k = stageScale;                          // 화면 맞춤 배율만큼 좌표를 되돌림
    var from = $ing.find('.ing-img').offset();
    var stageOff = $stage.offset();
    var $box = $('#basketItems');
    var target = $box.offset();
    var bx = (target.left - stageOff.left) / k, by = (target.top - stageOff.top) / k;
    var BW = $box.width(), BH = $box.height(), IS = 78;
    var startLeft = (from.left - stageOff.left) / k, startTop = (from.top - stageOff.top) / k;
    if (fromPos) { startLeft = fromPos.left; startTop = fromPos.top; }   // 끌어서 놓은 자리에서 출발
    // 바구니 안 착지 자리: 끌어다 놓았으면 놓은 자리, 누르면 비어 있는 자리
    var spot;
    if (fromPos) {
      spot = { left: startLeft - bx, top: startTop - by + 26 };   // 놓은 자리에서 살짝 아래로 떨어짐
    } else {
      var cands = [[.5, .62], [.2, .7], [.8, .7], [.35, .4], [.65, .4]];
      spot = null;
      for (var c = 0; c < cands.length && !spot; c++) {
        var cx = BW * cands[c][0] - IS / 2, cy = BH * cands[c][1] - IS / 2, free = true;
        $box.children('.b-item').each(function () {
          var q = $(this).position();
          if (Math.abs(q.left / k - cx) < 56 && Math.abs(q.top / k - cy) < 40) free = false;
        });
        if (free) spot = { left: cx, top: cy };
      }
      if (!spot) spot = { left: BW / 2 - IS / 2, top: BH / 2 - IS / 2 };
    }
    spot.left = Math.max(-10, Math.min(BW - IS + 10, spot.left));
    spot.top = Math.max(-6, Math.min(BH - IS + 14, spot.top));
    var arc = fromPos ? 0 : 160;   // 끌어다 놓으면 놓은 자리에서 그대로 떨어짐

    var $fly = $('<div class="flyer"></div>').html(svgOf(id)).appendTo($stage)
      .css({ left: startLeft, top: startTop });

    var endLeft = bx + spot.left;
    var endTop  = by + spot.top;

    // jQuery animate로 0→1 진행값을 돌려 포물선 좌표를 계산
    $({ t: 0 }).animate({ t: 1 }, {
      duration: fromPos ? 240 : 750,
      easing: 'swing',
      step: function (t) {
        var x = startLeft + (endLeft - startLeft) * t;
        var y = startTop + (endTop - startTop) * t - Math.sin(Math.PI * t) * arc;
        $fly.css({ left: x, top: y, transform: fromPos ? 'none' : 'rotate(' + (t * 300) + 'deg) scale(' + (1 - t * .2) + ')' });
      },
      complete: function () {
        $fly.remove();
        basket.push(id);
        var $b = $('<button type="button" class="b-item land" title="냉장고로 돌려놓기"></button>')
          .attr('data-id', id).html(svgOf(id))
          .css({ left: spot.left, top: spot.top, zIndex: Math.round(spot.top) + 20 }).appendTo('#basketItems');
        $b.find('.ing-img').css('transform', 'rotate(' + (Math.random() * 24 - 12).toFixed(1) + 'deg)');
        setTimeout(function () { $b.removeClass('land'); }, 600);
        $('.basket').removeClass('bump');
        void $('.basket')[0].offsetWidth;          // 애니메이션 재시작
        $('.basket').addClass('bump');
        update();
      }
    });
  }

  /* ---------- 5) 바구니 판단 ---------- */
  function contains(arr, x) { return $.inArray(x, arr) > -1; }
  function every(list, fn) { for (var i = 0; i < list.length; i++) { if (!fn(list[i])) return false; } return true; }

  function update(keepTab) {
    // 담긴 재료가 모두 들어가는 수업 = 아직 갈 수 있는 수업 / 재료가 다 모인 수업 = 완성
    var candidates = [], complete = [];
    $.each(DESSERTS, function (i, d) {
      if (every(basket, function (x) { return contains(d.ings, x); })) candidates.push(i);
      if (basket.length && every(d.ings, function (x) { return contains(basket, x); })) complete.push(i);
    });
    if (!keepTab) activeTab = complete.length ? complete.length - 1 : 0;

    buildGuide(candidates);

    if (complete.length) {
      showResult(complete);
    } else {
      lastDone = '';
      $.each(revealTimers, function (i, t) { clearTimeout(t); });
      revealTimers = [];
      $('#cardResult').hide(); $('#cardEmpty').show(); $('#cardTabs').empty();
      $('#stage').removeClass('is-done');
      $('#bDessert').removeClass('show');
      $('#schedule tr').removeClass('focus');
    }
  }

  // 힌트: 레시피 카드 안에 늘 보임 (재료가 다 모이면 레시피로 바뀜)
  function buildGuide(candidates) {
    var html = '';
    if (!basket.length) {
      html = '<p class="g-big">재료를 담아 보세요</p>';
    } else if (candidates.length) {
      html = '<p class="g-title">이 재료로 만들 수 있는 디저트</p>';
      $.each(candidates, function (k, i) {
        var d = DESSERTS[i];
        var left = $.grep(d.ings, function (x) { return !contains(basket, x); });
        var names = $.map(left, function (x) { return INGREDIENTS[x].ko; }).join(', ');
        html += '<p class="g-row"><b>' + d.no + '</b>' + d.name + (names ? '<span> — ' + names + '도 함께</span>' : '') + '</p>';
      });
    } else {
      html = '<p class="g-title">함께 쓰는 디저트가 없어요</p>';
      $.each(basket, function (k, x) {
        var nos = $.map(DESSERTS, function (d) { return contains(d.ings, x) ? d.no : null; }).join(' · ');
        html += '<p class="g-row">' + INGREDIENTS[x].ko + '<span> → ' + nos + '</span></p>';
      });
    }
    $('#cardGuide').html(html);
  }

  // 디저트가 완성되는 순간 바구니에서 반짝이가 터짐
  var lastDone = '';
  function burst() {
    var $area = $('#basketArea');
    for (var i = 0; i < 12; i++) {
      var ang = i / 12 * Math.PI * 2, dist = 90 + Math.random() * 60;
      $('<span class="spark"></span>').css({
        left: 170, top: 110,
        '--dx': (Math.cos(ang) * dist).toFixed(0) + 'px', '--dy': (Math.sin(ang) * dist * .7 - 30).toFixed(0) + 'px',
        animationDelay: (Math.random() * .12).toFixed(2) + 's'
      }).appendTo($area).delay(1100).queue(function () { $(this).remove(); });
    }
  }

  // 완성: 바구니 속 재료 → 디저트 도트, 위 카드 → 간단 레시피, 아래 → 일정표(해당 회차 강조)
  function showResult(complete) {
    var d = DESSERTS[complete[activeTab]];
    var key = complete.join(',') + '/' + activeTab;
    var fresh = key !== lastDone;
    lastDone = key;

    $('#stage').addClass('is-done');
    $('#bDessert').attr('src', 'img/' + d.img + '.' + IMG_EXT).addClass('show');
    $('#schedule tr').each(function () { $(this).toggleClass('focus', $(this).data('i') === complete[activeTab]); });
    $('#cardEmpty').hide(); $('#cardResult').show();

    $('#resKicker').text('CLASS ' + d.no + ' · 2027.' + d.date + ' (토)');
    $('#resName').text(d.name);
    $('#resEn').text(d.en);
    $('#resSteps').html($.map(d.steps, function (s) { return '<li>' + s + '</li>'; }).join(''));
    // 과정 그림: 지그재그로 흩어 놓은 카드 + 점선 곡선 화살표
    var ARW = [
      '<svg class="pic-arrow a1" viewBox="0 0 60 50"><path d="M4 8 C 30 4, 46 18, 48 40" /><path class="hd" d="M41 33 L48 42 L54 32" /></svg>',
      '<svg class="pic-arrow a2" viewBox="0 0 60 50"><path d="M6 42 C 22 44, 40 34, 50 10" /><path class="hd" d="M42 13 L51 8 L54 18" /></svg>'
    ];
    $('#resPics').html($.map([1, 2, 3], function (n) {
      return (n > 1 ? ARW[n - 2] : '') +
             '<figure class="pic p' + n + '"><img src="img/' + d.img + '-s' + n + '.png" alt=""><figcaption>' + n + '</figcaption></figure>';
    }).join(''));

    if (fresh) {
      burst();
      $.each(revealTimers, function (i, t) { clearTimeout(t); });
      revealTimers = [];
      var $parts = $('#resKicker, #resName, #resEn').add($('#resSteps li')).add($('#resPics .pic, #resPics .pic-arrow'));
      $parts.addClass('reveal').removeClass('show');
      var order = [['#resKicker', '#resName', '#resEn'], ['#resSteps li:eq(0)', '#resPics .pic:eq(0)'], ['#resSteps li:eq(1)'],
                   ['#resSteps li:eq(2)', '#resPics .pic-arrow:eq(0)', '#resPics .pic:eq(1)'], ['#resSteps li:eq(3)'],
                   ['#resSteps li:eq(4)', '#resPics .pic-arrow:eq(1)', '#resPics .pic:eq(2)']];
      $.each(order, function (k, group) {
        revealTimers.push(setTimeout(function () { $(group.join(',')).addClass('show'); }, 300 + k * 260));
      });
    }

    var $tabs = $('#cardTabs').empty();
    if (complete.length > 1) {
      $.each(complete, function (k, i) {
        $('<button type="button"></button>').text(DESSERTS[i].name).attr('data-tab', k)
          .toggleClass('on', k === activeTab).appendTo($tabs);
      });
    }
  }

  /* ---------- 6) 첫 화면 등장 ---------- */
  // 제목 글자를 한 글자씩 나눠서 떨어뜨림
  $('.title .t-line').each(function () {
    var chars = $(this).text().split('');
    $(this).html($.map(chars, function (c) {
      return '<span class="ch">' + (c === ' ' ? '&nbsp;' : c) + '</span>';
    }).join(''));
  });

  setTimeout(function () { $('body').addClass('is-ready'); }, 100);
  $('.title .ch').each(function (i) {
    var $c = $(this);
    setTimeout(function () { $c.addClass('on'); }, 700 + i * 70);
  });
  // 실온 재료(협탁)는 처음부터 하나씩 등장
  $('.ing.room').each(function (i) { $(this).css('transition-delay', (0.9 + i * 0.08) + 's'); });
  setTimeout(function () { $('.ing.room').css('transition-delay', ''); }, 2200);

  // 냉장고 문을 누르면 열리며 사라지고, 냉장 재료가 하나씩 등장
  $('#doorBtn').on('click', function () {
    $('#fridge').addClass('door-open');
    $('#fridgeHint').text('재료를 누르거나 바구니로 끌어다 놓아 보세요');
    $('.ing.cold').each(function (i) { $(this).css('transition-delay', (0.35 + i * 0.08) + 's'); });
    setTimeout(function () { $('.ing.cold').css('transition-delay', ''); }, 1500);
  });

  fitStage();
  $(window).on('resize', fitStage);

  update();
});
