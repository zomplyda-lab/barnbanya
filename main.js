/* БарнБаня — интерактив: меню, «сегодня», лайтбокс */
(function () {
  // мобильное меню
  var burger = document.querySelector('.burger');
  var mnav = document.getElementById('mnav');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    mnav.hidden = !open;
  }
  burger.addEventListener('click', function () { setMenu(mnav.hidden); });
  mnav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });

  // что сегодня — по времени Челябинска (UTC+5)
  var DAYS = {
    0: ['family', 'семейный день'], 1: ['off', 'выходной'], 2: ['men', 'мужской день'],
    3: ['family', 'семейный день'], 4: ['men', 'мужской день'], 5: ['family', 'семейный день'],
    6: ['men', 'мужской день']
  };
  var now = new Date(Date.now() + (new Date().getTimezoneOffset() + 300) * 60000);
  var dow = now.getDay(), hour = now.getHours() + now.getMinutes() / 60;
  var today = document.getElementById('today');
  var txt = today.querySelector('.today__text');
  var d = DAYS[dow];
  var dayEl = document.querySelector('.week__day[data-dow="' + dow + '"]');
  if (dayEl) { dayEl.classList.add('is-today'); var tag = document.createElement('span'); tag.className = 'today-tag'; tag.textContent = 'сегодня'; dayEl.appendChild(tag); }
  if (d[0] === 'off') {
    txt.innerHTML = 'Сегодня выходной. Завтра — <b>мужской день</b>, с 12:00';
  } else if (hour >= 12 && hour < 22) {
    today.classList.add('is-open');
    txt.innerHTML = 'Сейчас открыто: <b>' + d[1] + '</b>, до 22:00';
  } else if (hour < 12) {
    txt.innerHTML = 'Сегодня <b>' + d[1] + '</b>, открываемся в 12:00';
  } else {
    var n = DAYS[(dow + 1) % 7];
    txt.innerHTML = n[0] === 'off'
      ? 'Уже закрыто. Завтра выходной, ждём во вторник с 12:00'
      : 'Уже закрыто. Завтра <b>' + n[1] + '</b>, с 12:00';
  }

  // лайтбокс галереи
  var items = Array.prototype.slice.call(document.querySelectorAll('#gallery .g'));
  var lb = document.getElementById('lb');
  var lbImg = lb.querySelector('img'), lbCap = lb.querySelector('figcaption');
  var cur = 0, lastFocus = null;
  function show(i) {
    cur = (i + items.length) % items.length;
    var img = items[cur].querySelector('img');
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = img.alt;
  }
  function open(i) { lastFocus = document.activeElement; show(i); lb.hidden = false; document.body.style.overflow = 'hidden'; lb.querySelector('.lb__close').focus(); }
  function close() { lb.hidden = true; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  items.forEach(function (el, i) { el.addEventListener('click', function () { open(i); }); });
  lb.querySelector('.lb__close').addEventListener('click', close);
  lb.querySelector('.lb__prev').addEventListener('click', function () { show(cur - 1); });
  lb.querySelector('.lb__next').addEventListener('click', function () { show(cur + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
  var x0 = null;
  lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    x0 = null;
  });
})();

/* Ближайшие матчи «Трактора», КХЛ 2026/27. Дата, хозяева, гости. */
(function(){
  var M=[
  ["2026-12-01","Лада","Трактор"],["2026-12-03","Автомобилист","Трактор"],["2026-12-05","Металлург Мг","Трактор"],
  ["2026-12-17","Барыс","Трактор"],["2026-12-19","Авангард","Трактор"],["2026-12-23","Металлург Мг","Трактор"],
  ["2026-12-25","Барыс","Трактор"],["2026-12-27","Трактор","Нефтехимик"],
  ["2027-01-04","Трактор","Динамо Мн"],["2027-01-06","Трактор","Салават Юлаев"],["2027-01-10","Трактор","Нефтехимик"],
  ["2027-01-13","Автомобилист","Трактор"],["2027-01-15","Салават Юлаев","Трактор"],["2027-01-17","Сибирь","Трактор"],
  ["2027-01-19","Трактор","Салават Юлаев"],["2027-01-22","Трактор","Динамо М"],["2027-01-24","Трактор","Барыс"],
  ["2027-01-28","Трактор","Металлург Мг"],["2027-01-30","Торпедо НН","Трактор"],
  ["2027-02-01","Сочи","Трактор"],["2027-02-03","Нефтехимик","Трактор"],["2027-02-11","Трактор","Адмирал"],
  ["2027-02-13","Трактор","Адмирал"],["2027-02-16","Трактор","Сочи"],["2027-02-19","Амур","Трактор"],
  ["2027-02-21","Амур","Трактор"],["2027-02-23","Адмирал","Трактор"],["2027-02-25","Адмирал","Трактор"],
  ["2027-02-28","Трактор","Авангард"],
  ["2027-03-02","Трактор","Северсталь"],["2027-03-07","Трактор","Автомобилист"],["2027-03-09","Трактор","Металлург Мг"],
  ["2027-03-11","Трактор","Торпедо НН"],["2027-03-13","Трактор","Авангард"],["2027-03-18","Авангард","Трактор"],
  ["2027-03-20","Салават Юлаев","Трактор"]
  ];
  var box=document.getElementById('matches'), list=document.getElementById('matches-list');
  if(!box||!list) return;
  // сегодняшняя дата по Челябинску (UTC+5)
  var now=new Date(Date.now()+5*3600e3), today=now.toISOString().slice(0,10);
  var mon=["янв","фев","мар","апр","мая","июн","июл","авг","сен","окт","ноя","дек"];
  var wd=["вс","пн","вт","ср","чт","пт","сб"];
  var up=M.filter(function(m){return m[0]>=today}).slice(0,4);
  if(!up.length) return;
  up.forEach(function(m){
    var d=new Date(m[0]+"T12:00:00Z"), home=m[1]==="Трактор", rival=home?m[2]:m[1];
    var li=document.createElement('li'); if(m[0]===today) li.className='is-today';
    var when=m[0]===today?'сегодня':(home?'дома':'в гостях');
    li.innerHTML='<span class="matches__date">'+d.getUTCDate()+' '+mon[d.getUTCMonth()]+'<small>'+wd[d.getUTCDay()]+'</small></span>'+
      '<span class="matches__vs">«Трактор» — '+rival+'</span><span class="matches__where">'+when+'</span>';
    list.appendChild(li);
  });
  box.hidden=false;
})();
