(function () {
  const data = window.KIIISK_RATING;
  if (!data) return;
  const sortPlayers = list => [...list].sort((a,b) => Number(b.points)-Number(a.points));
  const ratingRoot = document.querySelector('[data-rating-history]');
  const homeRoot = document.querySelector('[data-rating-top10]');
  const snapshots = [...(data.history || [])];
  const current = { date: data.currentDate || 'Последнее обновление', players: data.players || [] };
  // Актуальный рейтинг всегда первый и всегда берётся из players.
  const options = [current, ...snapshots.filter(s => s.date !== current.date)];
  function renderList(target, list, limit) {
    if (!target) return;
    target.innerHTML = '';
    sortPlayers(list).slice(0, limit || 30).forEach((p, i) => {
      const link = document.createElement('a');
      link.className = 'rating-card-link';
      link.href = p.url || '#';
      const card = document.createElement('div');
      card.className = 'rating-card' + (i < 3 ? ' rank-' + (i + 1) : '');
      const rank = document.createElement('div'); rank.className = 'rating-rank'; rank.textContent = '#' + (i + 1);
      const info = document.createElement('div'); info.className = 'rating-info';
      const nick = document.createElement('div'); nick.className = 'rating-nick ' + (i === 0 ? 'nick-white' : 'nick-gray'); nick.textContent = p.nick || '';
      const real = document.createElement('div'); real.className = 'rating-realname'; real.textContent = p.realName || '-';
      info.append(nick, real);
      const points = document.createElement('div'); points.className = 'rating-points';
      const val = document.createElement('span'); val.className = 'points-val'; val.textContent = p.points;
      const label = document.createElement('span'); label.className = 'points-lbl'; label.textContent = 'Points';
      points.append(val,label); card.append(rank,info,points); link.append(card); target.append(link);
    });
  }
  if (ratingRoot) {
    const selector = document.createElement('div');
    selector.className = 'rating-history-controls';
    const label = document.createElement('label'); label.textContent = 'История рейтинга';
    const select = document.createElement('select'); select.setAttribute('aria-label','Выбрать дату рейтинга');
    options.forEach((s,i) => {
      const option = document.createElement('option');
      option.value = String(i); option.textContent = (i === 0 ? 'Актуальный — ' : '') + s.date;
      select.append(option);
    });
    selector.append(label,select);
    const date = document.createElement('div'); date.className = 'rating-selected-date';
    ratingRoot.prepend(selector); ratingRoot.append(date);
    const list = ratingRoot.querySelector('.rating-list');
    function show(i) {
      const snap = options[Number(i)];
      renderList(list, snap.players, 30);
      
    }
    select.addEventListener('change', () => show(select.value));
    show(0);
  }
  if (homeRoot) {
    homeRoot.innerHTML = '';
    sortPlayers(current.players).slice(0,10).forEach((p,i) => {
      const li=document.createElement('li');
      const rank=document.createElement('span'); rank.className='rank'; rank.textContent=String(i+1);
      const nick=document.createElement('span'); nick.className='player-name'; nick.textContent=p.nick || '';
      const pts=document.createElement('span'); pts.className='badge-pts'; pts.textContent=p.points + ' Points';
      li.append(rank,nick,pts); homeRoot.append(li);
    });
  }
  const dateBadge=document.querySelector('[data-rating-current-date]');
  if(dateBadge) dateBadge.textContent=current.date;
})();
