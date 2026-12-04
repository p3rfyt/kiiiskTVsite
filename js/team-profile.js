/* Отрисовка профиля команды Perf Team. */
(() => {
  'use strict';
  const catalog = window.KIIISK_TROPHIES || {};
  const host = document.getElementById('teamTrophyRibbon');
  const teamTrophies = ['ksc', 'kdc3', 'wingman20'];
  const wins = teamTrophies.map(id => catalog[id]).filter(Boolean);
  if (host) {
    if (!wins.length) host.innerHTML = '<div class="team-chart-empty"><strong>Трофеи пока не добавлены</strong></div>';
    else {
      const cards = wins.map(t => {
        const details = [t.series ? `<span class="profile-trophy__series">${t.series}</span>` : '', t.date ? `<span>${t.date}</span>` : '', '<span class="profile-trophy__place">1 место</span>', t.href ? '<span class="profile-trophy__open">Открыть турнир →</span>' : ''].filter(Boolean).join('');
        const inner = `<img class="profile-trophy__art" src="${t.image}" alt="${t.name}" loading="lazy"><div class="profile-trophy__name">${t.name}</div><div class="profile-trophy__details">${details}</div>`;
        return t.href ? `<a class="profile-trophy profile-trophy--link" href="${t.href}">${inner}</a>` : `<div class="profile-trophy">${inner}</div>`;
      }).join('');
      host.innerHTML = `<div class="profile-trophy-ribbon"><div class="profile-trophy-ribbon__track">${cards}</div></div>`;
    }
  }

  const dataNode = document.getElementById('teamProfileData');
  let data = { players: [], nameHistory: [], placementHistory: [] };
  try { if (dataNode) data = { ...data, ...JSON.parse(dataNode.textContent) }; }
  catch (error) { console.error('Не удалось прочитать данные профиля команды:', error); }
  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

  // Ссылки на существующие профили игроков (имена файлов сохраняют регистр).
  const playerPages = ['AriboN','Caiooqz','Chistoobatya','Dacha','Dan_Tre','Demon','Director','GolovachLena','Haradov','Hiracle','Kerfox','LubAltyx','Mynraf','Ndsaer','Oslik','Romie','Sdwgshnik','Shershulla','Soh1so','Sondex','b1ma','danyalaman','fallen','kiiisk','m1smi13','n1kson1k','pasyama','perf','pinkman','sany9b','shitsuren','skyrz'];
  const findPlayerPage = nickname => {
    const key = String(nickname || '').trim().toLowerCase();
    const aliases = { 'p3rf':'perf', 'mlg_konchik':'', 'n1ksonik':'n1kson1k' };
    const wanted = aliases[key] ?? key;
    return playerPages.find(name => name.toLowerCase() === wanted) || null;
  };
  document.querySelectorAll('.team-lineup-slot').forEach(slot => {
    const img = slot.querySelector('.team-lineup-photo img');
    const nick = slot.querySelector('.team-lineup-nickname');
    if (!img) return;
    const nickname = nick?.textContent?.trim() || img.alt;
    const page = findPlayerPage(nickname);
    if (!page) return;
    const photo = img.closest('.team-lineup-photo');
    if (photo && photo.tagName !== 'A') {
      const link = document.createElement('a');
      link.href = `../Players/${page}.html`;
      link.className = 'team-lineup-photo-link';
      link.setAttribute('aria-label', `Открыть профиль игрока ${nickname}`);
      photo.parentNode.insertBefore(link, photo);
      link.appendChild(photo);
    }
  });

  const list = document.getElementById('teamPlayerHistory');
  if (list) list.innerHTML = (data.players || []).map(player => {
    const current = player.status === 'current';
    const page = findPlayerPage(player.name);
    const name = escapeHTML(player.name);
    const playerName = page ? `<a class="team-history-player-link" href="../Players/${page}.html">${name}</a>` : `<strong>${name}</strong>`;
    return `<div class="team-history-player"><div class="team-history-player-main"><span class="team-player-indicator ${current ? 'is-current' : ''}"></span>${playerName}</div><span class="team-player-status ${current ? 'is-current' : 'is-former'}">${current ? 'В команде' : 'Бывший'}</span></div>`;
  }).join('') || '<div class="team-chart-empty"><strong>Игроки пока не добавлены</strong></div>';

  // История названий: крупная горизонтальная временная шкала.
  const names = (data.nameHistory || []).slice().filter(item => item && item.name).sort((a,b) => Number(a.year)-Number(b.year));
  const nameHost = document.getElementById('teamNameChart');
  if (nameHost && names.length) {
    const cards = names.map((item, index) => `<div class="team-name-timeline-item"><span class="team-name-timeline-dot"></span><span class="team-name-timeline-year">${escapeHTML(item.year || '—')}</span><strong>${escapeHTML(item.name)}</strong>${index === names.length - 1 ? '<small></small>' : ''}</div>`).join('');
    nameHost.innerHTML = `<div class="team-name-timeline" role="list">${cards}</div>`;
  }

  // Места поддерживают целое число или диапазон: 1, "3-4", "5–8".
  const parsePlace = value => {
    if (typeof value === 'number' && Number.isFinite(value) && value > 0) return { from:value, to:value, label:String(value) };
    const match = String(value ?? '').trim().match(/^(\d+)\s*[-–—]\s*(\d+)$/);
    if (match) {
      const a=Number(match[1]), b=Number(match[2]);
      if (a>0 && b>=a) return { from:a, to:b, label:`${a}–${b}` };
    }
    const single=Number(value);
    return Number.isInteger(single) && single>0 ? {from:single,to:single,label:String(single)} : null;
  };
  const placements = (data.placementHistory || []).map(item => ({...item, range:parsePlace(item.place)})).filter(item => item.range);
  const placementHost = document.getElementById('teamPlacementChart');
  if (placementHost && placements.length) {
    const maxPlace = Math.max(4, ...placements.map(item => item.range.to));
    const W = Math.max(620, placements.length * 142 + 90), H=300, L=54, R=24, T=28, B=92;
    const plotH=H-T-B, plotW=W-L-R;
    const y = place => T + ((place-1)/Math.max(maxPlace-1,1))*plotH;
    const step=placements.length>1 ? plotW/(placements.length-1) : 0;
    const x = i => placements.length===1 ? L+plotW/2 : L+i*step;
    const grid=[];
    for(let place=1; place<=maxPlace; place++) {
      const gy=y(place);
      grid.push(`<line class="team-placement-grid" x1="${L}" y1="${gy}" x2="${W-R}" y2="${gy}"/><text class="team-placement-rank" x="${L-12}" y="${gy+4}" text-anchor="end">${place}</text>`);
    }
    const marks=placements.map((item,i)=>{
      const cx=x(i), top=y(item.range.from), bottom=y(item.range.to), mid=(top+bottom)/2;
      const title=`${item.tournament}${item.year ? ` · ${item.year}` : ''}: ${item.range.label} место`;
      const barHeight=Math.max(9,bottom-top);
      const barY=item.range.from===item.range.to ? top-5 : top;
      const tournament=escapeHTML(item.tournament);
      return `<g class="team-placement-entry"><title>${escapeHTML(title)}</title><rect class="team-placement-bar" x="${cx-17}" y="${barY}" width="34" height="${item.range.from===item.range.to?10:barHeight}" rx="5"/><text class="team-placement-value" x="${cx}" y="${Math.max(17,top-12)}" text-anchor="middle">${escapeHTML(item.range.label)}</text><text class="team-placement-tournament" x="${cx}" y="${H-B+23}" text-anchor="middle">${tournament}</text><text class="team-placement-year" x="${cx}" y="${H-18}" text-anchor="middle">${escapeHTML(item.year || '')}</text></g>`;
    }).join('');
    placementHost.innerHTML=`<div class="team-placement-scroll"><svg class="team-placement-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Места команды на турнирах">${grid.join('')}${marks}</svg></div><div class="team-placement-legend"><span></span><span></span></div><div class="team-placement-results">${placements.map(item=>`<div class="team-placement-result"><strong>${escapeHTML(item.range.label)} место</strong><span>${escapeHTML(item.tournament)}</span><small>${escapeHTML(item.year || '')}</small></div>`).join('')}</div>`;
  }
})();
