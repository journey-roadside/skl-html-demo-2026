/* ============================================================
   联盟排行榜（pages/alliance-leaderboard.html）
   轻交互：概览卡数字滚动 + 共享热度排行 tab 切换（重绘条形图）。
   数据为静态演示口径，与页面文案一致。
   ============================================================ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 概览卡数字滚动（仿官网首页 .stat 的 data-count） ---------- */
  function runCount(el) {
    var target = Number(el.getAttribute('data-count') || '0') || 0;
    var decimals = Number(el.getAttribute('data-decimals') || '0') || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var start = performance.now();
    var dur = 900;
    (function tick(now) {
      var p = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var value = (target * eased).toFixed(decimals);
      el.textContent = Number(value).toLocaleString('zh-CN', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      }) + suffix;
      if (p < 1) { requestAnimationFrame(tick); }
    })(start);
  }

  var countEls = document.querySelectorAll('[data-count]');
  if (!countEls.length) { return; }

  if (reduceMotion || typeof IntersectionObserver === 'undefined') {
    countEls.forEach(function (el) { el.textContent = formatStatic(el); });
  } else {
    var countIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) { return; }
        countIO.unobserve(en.target);
        runCount(en.target);
      });
    }, { threshold: 0.4 });
    countEls.forEach(function (el) { countIO.observe(el); });
  }

  function formatStatic(el) {
    var decimals = Number(el.getAttribute('data-decimals') || '0') || 0;
    var value = Number(el.getAttribute('data-count') || '0') || 0;
    return value.toLocaleString('zh-CN', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }) + (el.getAttribute('data-suffix') || '');
  }

  /* ---------- 共享热度排行：tab 切换重绘条形图 ---------- */
  var RANK_DATA = {
    files: [
      { name: '湖北社科成果知识图谱建设路径', value: 542 },
      { name: '城乡公共服务均等化政策综述', value: 418 },
      { name: '基层公共文化服务数字化建设的地方实践', value: 286 },
      { name: '县域社会治理创新的比较研究', value: 174 },
      { name: '公共文化空间参与式更新案例', value: 132 },
      { name: '数字治理与公共政策协同分析', value: 98 },
      { name: '湖北社科人才队伍建设研究', value: 86 }
    ],
    topics: [
      { name: '政策研究', value: 68 },
      { name: '基层治理', value: 52 },
      { name: '区域发展', value: 47 },
      { name: '文化传播', value: 39 },
      { name: '成果案例', value: 35 },
      { name: '社会治理', value: 31 },
      { name: '理论宣讲', value: 26 }
    ]
  };

  var tabsWrap = document.querySelector('[data-rank-tabs]');
  var barsWrap = document.querySelector('[data-rank-bars]');
  if (!tabsWrap || !barsWrap) { return; }

  function renderBars(key) {
    var rows = RANK_DATA[key];
    if (!rows) { return; }
    var max = rows[0].value;
    barsWrap.innerHTML = rows.map(function (row, i) {
      var pct = Math.max(Math.round((row.value / max) * 100), 4);
      return '<div class="rank-bar-row' + (i === 0 ? ' is-lead' : '') + '">' +
        '<span class="rank-bar-name">' + row.name + '</span>' +
        '<div class="rank-bar-track"><div class="rank-bar-fill" style="width: ' + pct + '%">' +
        '<span class="rank-bar-value">' + row.value.toLocaleString('zh-CN') + '</span>' +
        '</div></div></div>';
    }).join('');
  }

  tabsWrap.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-rank-tab]');
    if (!btn || btn.classList.contains('is-active')) { return; }
    tabsWrap.querySelectorAll('[data-rank-tab]').forEach(function (b) {
      var active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    renderBars(btn.getAttribute('data-rank-tab'));
  });
})();
