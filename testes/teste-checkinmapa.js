/* A2: tocar num check-in do historico abre o mapa no local dele.
   Pedido do proprietario em 16/12/2026: "ao clicar em um check-in que ele fez, o mapa envia
   direto para o local... ele pode ter ficado offline e a gente nao consegue verificar de onde
   ele fez". O evento do historico nao guardava a posicao: so check-in novo tem local; o antigo
   diz "local nao registrado", sem inventar ponto.
   Leaflet e trocado por um falso (o real vem de CDN) que imita o que a revisao mediu no real:
   fitBounds ANIMA, e setView no meio da animacao e ignorado ate o 'zoomend'. */
const { chromium } = require('playwright');
const path = require('path'), http = require('http'), fs = require('fs');
const RAIZ = process.env.MAPPO_RAIZ || path.resolve(__dirname, '..');
function assert(c, m) { if (!c) throw new Error('FALHOU: ' + m); console.log('  ok - ' + m); }

(async () => {
  const srv = http.createServer((rq, rs) => {
    const p = rq.url === '/' ? '/index.html' : rq.url.split('?')[0]; const f = path.join(RAIZ, p);
    if (!fs.existsSync(f)) { rs.writeHead(404); rs.end(); return; } rs.writeHead(200); rs.end(fs.readFileSync(f));
  });
  await new Promise(r => srv.listen(0, r));
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } });
  const erros = []; pg.on('pageerror', e => erros.push(e.message));
  await pg.goto('http://localhost:' + srv.address().port + '/', { waitUntil: 'load' });
  await pg.waitForTimeout(300);
  await pg.evaluate(() => {
    _gravarTourVisto(); _tourEntrarView = () => {};
    const camada = (tipo, ll, o) => ({ tipo, ll, o, addTo(m) { m.camadas.push(this); return this; }, on() { return this; },
      setLatLng(x) { this.ll = x; return this; }, setIcon() { return this; }, setLatLngs() { return this; }, setStyle() { return this; } });
    window.L = {
      map() { const m = { camadas: [], centro: null, zoom: null, _animatingZoom: false, _zoomend: null,
        setView(c, z) { if (this._animatingZoom) return this; this.centro = c; this.zoom = z; return this; },
        fitBounds() { this.centro = 'fitBounds'; this._animatingZoom = true; return this; },
        once(ev, fn) { if (ev === 'zoomend') this._zoomend = fn; return this; },
        terminarAnimacao() { this._animatingZoom = false; const f = this._zoomend; this._zoomend = null; if (f) f(); },
        invalidateSize() {}, remove() {}, removeLayer(l) { this.camadas = this.camadas.filter(x => x !== l); } };
        window.__mapas = (window.__mapas || []).concat(m); return m; },
      tileLayer() { return { addTo() { return this; } }; },
      marker: (ll, o) => camada('marker', ll, o), circle: (ll, o) => camada('circle', ll, o),
      polyline: (ll, o) => camada('polyline', ll, o), divIcon: o => o
    };
    window.__mapa = () => window.__mapas[window.__mapas.length - 1];
    window.__btnJoao = i => [...document.querySelectorAll('#mapaCardHistorico details')].find(d => d.dataset.p === 'Joao Campo').querySelectorAll('button.hist-evento')[i];
  });

  console.log('\n=== CHECK 1: o local do check-in vai para o documento do proprio tecnico, nao para o historico compartilhado ===');
  const r1 = await pg.evaluate(() => {
    session = { perfil: 'tecnico', nome: 'Joao Campo', uid: 'u2', role: 'Tecnico', workspaceId: 'ws' };
    localizacaoHistorico = []; localStorage.removeItem('mappo_checkin_locais');
    salvarPosicao({ coords: { latitude: -16.686912345, longitude: -49.264812345, accuracy: 23.6 } }, 'fixo');
    salvarPosicao({ coords: { latitude: -16.7, longitude: -49.3, accuracy: 5 } }); // ping do ao vivo: nao loga
    const ev = localizacaoHistorico[0];
    return { n: localizacaoHistorico.length, ev, chave: _chaveCheckin(ev),
             locais: JSON.parse(localStorage.getItem('mappo_checkin_locais') || '{}'), corpo: _meuCorpoPosicao() };
  });
  console.log('   ', JSON.stringify(r1));
  const meu = ((r1.locais['Joao Campo'] || {})[r1.chave]) || {};
  assert(r1.n === 1, 'um check-in = um evento (o ping periodico continua fora do historico)');
  assert(!('lat' in r1.ev) && !('lng' in r1.ev), 'o historico compartilhado NAO leva coordenada (la qualquer membro grava)');
  assert(meu.lat === -16.68691 && meu.lng === -49.26481 && meu.acc === 24, 'o local fica guardado no aparelho, com 5 casas (~1 m) e a precisao');
  assert(r1.corpo.checkins && r1.corpo.checkins[r1.chave] && Object.keys(r1.corpo.checkins).length === 1,
    'e entra no corpo do documento live/{uid} (so o dono grava), sem o ping do ao vivo');

  console.log('\n=== CHECK 2: no historico, so vira botao o local que esta no documento do DONO do nome ===');
  await pg.evaluate(() => {
    session = { perfil: 'gestor', nome: 'Paulo', uid: 'u', role: 'Gestor', workspaceId: 'ws' };
    entrarApp(); const s = document.getElementById('splashScreen'); if (s) s.remove();
    const XSS = '<img src=x onerror=window.__xss=1>';
    tecnicos = [{ nome: 'Joao Campo', uid: 'uJ', ativo: true }, { nome: 'Maria Equipe', uid: 'uM', ativo: true }, { nome: XSS, uid: 'uX', ativo: true }];
    localStorage.removeItem('mappo_locations'); localStorage.removeItem('mappo_live');
    Object.keys(_posicoesPorUid).forEach(u => delete _posicoesPorUid[u]);
    _posicoesPorUid.uJ = { checkins: {
      '2026-11-20|13:37:27|fixo': { lat: -16.6869, lng: -49.2648, acc: 24 },
      '2026-11-19|07:00:00|ao_vivo': { lat: -16.6, lng: -49.2, acc: 1e20 },
      '2026-10-04|09:00:00|fixo': { lat: 'abc', lng: -49 },
      '2026-10-03|09:00:00|fixo': { lat: -16.5, lng: 999 },
      '2026-10-02|09:00:00|fixo': { lat: 0, lng: 0 } } };
    _posicoesPorUid.uM = { checkins: { '2026-10-01|09:00:00|fixo': { lat: -16.4, lng: -49 } } }; // Maria "assina" um local para o Joao
    _posicoesPorUid.uX = { checkins: { '2026-11-01|08:00:00|fixo': { lat: -16.5, lng: -49.1, acc: 300 } } };
    localizacaoHistorico = [
      { prestador: 'Joao Campo', tipo: 'fixo', data: '2026-11-20', hora: '13:37:27' },
      { prestador: 'Joao Campo', tipo: 'ao_vivo', data: '2026-11-19', hora: '07:00:00' },
      { prestador: 'Joao Campo', tipo: 'fixo', data: '2026-10-06', hora: '11:00:00', lat: -23.55, lng: -46.63, acc: 5 }, // forjado no historico
      { prestador: 'Joao Campo', tipo: 'fixo', data: '2026-10-05', hora: '10:18:47' },
      { prestador: 'Joao Campo', tipo: 'fixo', data: '2026-10-04', hora: '09:00:00' },
      { prestador: 'Joao Campo', tipo: 'fixo', data: '2026-10-03', hora: '09:00:00' },
      { prestador: 'Joao Campo', tipo: 'fixo', data: '2026-10-02', hora: '09:00:00' },
      { prestador: 'Joao Campo', tipo: 'fixo', data: '2026-10-01', hora: '09:00:00' },
      { prestador: XSS, tipo: 'fixo', data: '2026-11-01', hora: '08:00:00' },
      { prestador: 'Dado Ruim', tipo: 'fixo', data: '<img src=x onerror=window.__xss3=1>', hora: '08:00:00' },
      { prestador: 'Dado Ruim', tipo: 'fixo', data: 20261120, hora: '08:00:00' }
    ];
    nav('mapa');
  });
  await pg.waitForTimeout(250);
  const r2 = await pg.evaluate(() => {
    const cx = [...document.querySelectorAll('#mapaCardHistorico details')].find(d => d.dataset.p === 'Joao Campo');
    cx.querySelector('summary').click();
    const linhas = [...cx.querySelectorAll('.hist-evento')];
    const ruim = [...document.querySelectorAll('#mapaCardHistorico details')].find(d => d.dataset.p === 'Dado Ruim');
    if (ruim) ruim.querySelector('summary').click();
    return { linhas: linhas.map(l => ({ tag: l.tagName, txt: l.textContent.replace(/\s+/g, ' ').trim(), aria: l.getAttribute('aria-label') })),
             xss3: !!window.__xss3, ruimNaTela: !!ruim };
  });
  console.log('   ', JSON.stringify(r2.linhas.map(l => l.tag + ':' + l.txt.slice(0, 40))));
  const L2 = r2.linhas;
  assert(L2.length === 8, 'as 8 linhas do Joao aparecem');
  assert(L2[0].tag === 'BUTTON' && L2[1].tag === 'BUTTON', 'check-in e inicio do ao vivo com local no documento dele sao botoes (tocaveis)');
  assert(L2[2].tag !== 'BUTTON', 'local FORJADO no historico compartilhado e ignorado: nao vira ponto');
  assert(L2[3].tag !== 'BUTTON' && /local n[aã]o registrado/i.test(L2[3].txt), 'o antigo, sem local, diz "local nao registrado" e nao e botao');
  assert(L2[4].tag !== 'BUTTON' && L2[5].tag !== 'BUTTON', 'local invalido (texto; longitude 999 com latitude valida) nao vira ponto');
  assert(L2[6].tag !== 'BUTTON', 'coordenada 0,0 (GPS que falhou) nao vira ponto no Golfo da Guine');
  assert(L2[7].tag !== 'BUTTON', 'o documento de OUTRA pessoa nao da local a um check-in do Joao');
  assert(!L2[0].aria && /Check-in/.test(L2[0].txt) && /Ver no mapa/.test(L2[0].txt), 'o leitor de tela ouve o texto inteiro (sem rotulo que o substitua)');
  assert(r2.ruimNaTela && !r2.xss3, 'data maliciosa vinda da nuvem aparece como texto e data que nao e texto nao derruba o mapa');

  console.log('\n=== CHECK 3: tocar leva o mapa ao local, com o marcador e o circulo da precisao ===');
  const r3 = await pg.evaluate(() => {
    __btnJoao(0).click();
    const m = __mapa();
    const mk = m.camadas.filter(c => c.tipo === 'marker' && c.ll[0] === -16.6869 && c.ll[1] === -49.2648);
    const ci = m.camadas.filter(c => c.tipo === 'circle');
    const av = document.getElementById('mapaCheckinAviso');
    return { centro: m.centro, zoom: m.zoom, marcadores: mk.length, circulos: ci.map(c => ({ ll: c.ll, r: c.o.radius })),
             icone: mk[0] && (mk[0].o.icon.html || ''), aviso: av && av.style.display !== 'none' ? av.textContent.replace(/\s+/g, ' ').trim() : null };
  });
  console.log('   ', JSON.stringify({ ...r3, icone: String(r3.icone).slice(0, 80) }));
  assert(__ok(r3.centro, -16.6869), 'o mapa centraliza no local do check-in');
  function __ok(c, lat) { return Array.isArray(c) && c[0] === lat; }
  assert(r3.zoom >= 16, 'com zoom de rua para precisao boa (' + r3.zoom + ')');
  assert(r3.marcadores === 1 && /Joao/.test(r3.icone) && !/Campo/.test(r3.icone), 'um marcador naquele ponto, com o primeiro nome (como os outros marcadores)');
  assert(r3.circulos.length === 1 && r3.circulos[0].r === 24, 'o circulo mostra a precisao (24 m)');
  assert(r3.aviso && /Joao Campo/.test(r3.aviso) && /check-in/.test(r3.aviso) && /20\/11\/2026/.test(r3.aviso) && /13:37/.test(r3.aviso),
    'o aviso sobre o mapa diz quem, o que, o dia e a hora');
  assert(/voltar/i.test(r3.aviso), 'e tem o jeito de voltar ao mapa ao vivo');

  console.log('\n=== CHECK 4: a equipe chegando no sync nao tira o mapa do check-in ===');
  const r4 = await pg.evaluate(() => {
    localStorage.setItem('mappo_locations', JSON.stringify({ 'Maria Equipe': { lat: -17.3, lng: -48.28, acc: 10, ts: Date.now() } }));
    atualizarMarcadores();
    return { centro: __mapa().centro };
  });
  console.log('   ', JSON.stringify(r4));
  assert(__ok(r4.centro, -16.6869), 'posicao nova de outro tecnico nao enquadra a equipe por cima do check-in');

  console.log('\n=== CHECK 5: o mapa se redesenha (sync) com a equipe presente e o check-in continua la ===');
  const r5 = await pg.evaluate(async () => {
    renderView('mapa'); await new Promise(r => setTimeout(r, 200));
    const m = __mapa();
    return { centro: m.centro, marcadores: m.camadas.filter(c => c.tipo === 'marker' && c.ll[0] === -16.6869).length,
             aviso: document.getElementById('mapaCheckinAviso').style.display !== 'none' };
  });
  console.log('   ', JSON.stringify(r5));
  assert(r5.marcadores === 1 && __ok(r5.centro, -16.6869) && r5.aviso,
    'depois de redesenhar, o marcador, o centro e o aviso continuam (o enquadramento animado nao engole o ponto)');

  console.log('\n=== CHECK 6: tocar durante uma animacao do mapa espera ela acabar ===');
  const r6 = await pg.evaluate(() => {
    document.querySelector('#mapaCheckinAviso button').click(); // volta ao ao vivo: enquadra a equipe (anima)
    const m = __mapa(); const animando = m._animatingZoom;
    __btnJoao(0).click();
    const antes = m.centro; m.terminarAnimacao();
    return { animando, antes, depois: m.centro };
  });
  console.log('   ', JSON.stringify(r6));
  assert(r6.animando && r6.antes === 'fitBounds', 'cenario: o toque chegou com o mapa animando');
  assert(__ok(r6.depois, -16.6869), 'quando a animacao acaba, o mapa vai ao check-in');

  console.log('\n=== CHECK 7: "Voltar ao ao vivo" tira o marcador do check-in ===');
  const r7 = await pg.evaluate(() => {
    document.querySelector('#mapaCheckinAviso button').click();
    const m = __mapa(); m.terminarAnimacao();
    return { resto: m.camadas.filter(c => (c.tipo === 'marker' && c.ll[0] === -16.6869) || c.tipo === 'circle').length,
             aviso: document.getElementById('mapaCheckinAviso').style.display, centro: m.centro };
  });
  console.log('   ', JSON.stringify(r7));
  assert(r7.resto === 0 && r7.aviso === 'none', 'marcador, circulo e aviso somem');
  assert(r7.centro === 'fitBounds', 'e o mapa volta a enquadrar a equipe');

  console.log('\n=== CHECK 8: inicio do GPS ao vivo e precisao absurda ===');
  const r8 = await pg.evaluate(() => {
    __btnJoao(1).click();
    const m = __mapa(); m.terminarAnimacao();
    return { aviso: document.getElementById('mapaCheckinAviso').textContent.replace(/\s+/g, ' '),
             circulos: m.camadas.filter(c => c.tipo === 'circle').length, centro: m.centro };
  });
  console.log('   ', JSON.stringify(r8));
  assert(/GPS ao vivo/.test(r8.aviso) && !/check-in/.test(r8.aviso), 'o inicio do ao vivo e chamado assim, nao de check-in');
  assert(!/precis/.test(r8.aviso) && r8.circulos === 0 && __ok(r8.centro, -16.6), 'precisao absurda (1e20) vira "desconhecida": sem circulo pintando o mapa todo');
  const r8b = await pg.evaluate(() => {
    _checkinNoMapa = { nome: 'X', tipo: 'fixo', lat: -16, lng: -49, acc: 5000, quando: '' }; _mostrarCheckinNoMapa();
    return __mapa().zoom;
  });
  assert(r8b <= 13, 'precisao de 5 km enquadra o circulo, nao zoom de rua (' + r8b + ')');

  console.log('\n=== CHECK 9: nome malicioso nao vira codigo; sair e voltar ao mapa comeca limpo ===');
  const r9 = await pg.evaluate(async () => {
    const cx = [...document.querySelectorAll('#mapaCardHistorico details')].find(d => /img/.test(d.dataset.p));
    cx.querySelector('summary').click(); cx.querySelector('button.hist-evento').click();
    const aviso = document.getElementById('mapaCheckinAviso').innerHTML;
    const mk = __mapa().camadas.filter(c => c.tipo === 'marker' && c.ll[0] === -16.5);
    const icone = mk.length ? (mk[mk.length - 1].o.icon.html || '') : '(sem marcador)';
    nav('dashboard'); nav('mapa'); await new Promise(r => setTimeout(r, 200));
    const m = __mapa();
    return { xss: !!window.__xss, avisoImg: /<img/i.test(aviso), iconeImg: /<img/i.test(icone), icone: icone.slice(0, 60),
             limpo: document.getElementById('mapaCheckinAviso').style.display === 'none' && m.camadas.filter(c => c.tipo === 'circle').length === 0 };
  });
  console.log('   ', JSON.stringify(r9));
  assert(!r9.xss && !r9.avisoImg && !r9.iconeImg && r9.icone !== '(sem marcador)', 'o nome aparece como texto no aviso E no marcador, nao executa');
  assert(r9.limpo, 'entrar de novo no mapa volta ao ao vivo, sem check-in velho preso');

  console.log('\n=== CHECK 10: dois aparelhos do mesmo tecnico nao apagam os check-ins um do outro ===');
  const r10 = await pg.evaluate(() => {
    const nuvem = { pos: { lat: 1, lng: 1, ts: 100 }, checkins: { a: { lat: 1, lng: 1 } } };
    const meu = { pos: { lat: 2, lng: 2, ts: 200 }, checkins: { b: { lat: 2, lng: 2 } } };
    const j = _mergePosicaoDoc(nuvem, meu);
    const semMeus = _mergePosicaoDoc(nuvem, { pos: meu.pos });
    return { ck: Object.keys(j.checkins || {}).sort(), pos: j.pos.ts, semMeus: Object.keys(semMeus.checkins || {}) };
  });
  console.log('   ', JSON.stringify(r10));
  assert(r10.ck.join() === 'a,b', 'os check-ins sao UNIAO (o do outro aparelho fica)');
  assert(r10.pos === 200, 'a ultima posicao continua sendo a mais nova');
  assert(r10.semMeus.join() === 'a', 'aparelho sem check-in nenhum nao apaga os que estao na nuvem');

  console.log('\n=== CHECK 11: local de check-in chegando da nuvem com o mapa aberto aparece na hora ===');
  const r11 = await pg.evaluate(() => {
    localizacaoHistorico.push({ prestador: 'Maria Equipe', tipo: 'fixo', data: '2026-12-01', hora: '10:00:00' });
    renderView('mapa');
    const btnAntes = () => { const d = [...document.querySelectorAll('#mapaCardHistorico details')].find(x => x.dataset.p === 'Maria Equipe');
      return d ? d.querySelectorAll('button.hist-evento').length : -1; };
    const antes = btnAntes();
    _aplicarPosicaoDeUid('uM', JSON.stringify({ checkins: { '2026-12-01|10:00:00|fixo': { lat: -16.3, lng: -49.3, acc: 10 } } }));
    return { antes, depois: btnAntes() };
  });
  console.log('   ', JSON.stringify(r11));
  assert(r11.antes === 0 && r11.depois === 1, 'a linha ganha o "Ver no mapa" sem precisar sair da tela');

  console.log('\n=== CHECK 12: check-in nao faz o aparelho regravar live/{uid} sem parar, e o documento nao cresce sem fim ===');
  // revisao de 16/12/2026: o agendador comparava so pos/live com o documento, e o corpo com checkins nunca "batia" (~2 gravacoes/s, para sempre)
  const pg2 = await b.newPage();
  pg2.on('pageerror', e => erros.push(e.message));
  await pg2.goto('http://localhost:' + srv.address().port + '/', { waitUntil: 'load' });
  await pg2.waitForTimeout(300);
  const r12 = await pg2.evaluate(async () => {
    const esperar = ms => new Promise(r => setTimeout(r, ms));
    const ck = (n, dia) => { const o = {}; for (let i = 0; i < n; i++) o[dia + '|' + String(10 + Math.floor(i / 60)).padStart(2, '0') + ':' + String(i % 60).padStart(2, '0') + ':00|fixo'] = { lat: -16, lng: -49, acc: 5 }; return o; };
    const montar = docIni => {
      localStorage.removeItem('mappo_checkin_locais'); localStorage.removeItem('mappo_locations'); localStorage.removeItem('mappo_live');
      session = { perfil: 'tecnico', nome: 'Joao Campo', uid: 'u2', role: 'Tecnico', workspaceId: 'ws' };
      tecnicos = [{ nome: 'Joao Campo', uid: 'u2', ativo: true }];
      WORKSPACE = 'ws'; _bootDone = true; Object.keys(_posicoesPorUid).forEach(k => delete _posicoesPorUid[k]);
      const st = { doc: docIni, w: 0 };
      const ref = { get: async () => ({ exists: !!st.doc, data: () => ({ json: st.doc }) }),
        set: async d => { st.doc = d.json; st.w++; setTimeout(() => _naFilaSync('eco', () => _aplicarPosicaoDeUid('u2', st.doc)), 50); } }; // eco do onSnapshot, como o real
      const outro = { get: async () => ({ exists: false }), set: async () => {} }; // historico e demais documentos: nao contam aqui
      const col = { doc: () => ({ collection: c => ({ doc: () => (c === 'live' ? ref : outro) }) }) };
      fbDB = { collection: () => col, runTransaction: async fn => fn({ get: r => r.get(), set: (r, d) => r.set(d) }) };
      fbReady = true;
      if (docIni) _aplicarPosicaoDeUid('u2', docIni);
      return st;
    };
    // 1) um check-in, nuvem vazia
    const a = montar(null);
    salvarPosicao({ coords: { latitude: -16.68, longitude: -49.26, accuracy: 10 } }, 'fixo');
    await _doPush('mappo_live'); await esperar(3000);
    const umCheckin = { w: a.w, n: Object.keys(_obj(a.doc).checkins || {}).length };
    // 2) a nuvem ja tem MUITOS check-ins mais novos (outro aparelho) e este aparelho tem um antigo
    const b2 = montar(JSON.stringify({ checkins: ck(80, '2026-12-10') }));
    localStorage.setItem('mappo_checkin_locais', JSON.stringify({ 'Joao Campo': ck(1, '2026-01-01') }));
    await _doPush('mappo_live'); const w0 = b2.w; await esperar(3000);
    const cheio = { extra: b2.w - w0, n: Object.keys(_obj(b2.doc).checkins || {}).length, antigoFica: !!(_obj(b2.doc).checkins || {})['2026-01-01|10:00:00|fixo'] };
    // 3) checkins em formato desconhecido na nuvem: fica como esta
    const estranho = _mergePosicaoDoc({ checkins: 'formato-futuro' }, { checkins: ck(1, '2026-12-01') }).checkins;
    // 4) gravar o local no aparelho falhando (cota cheia) nao derruba o check-in
    montar(null); const orig = Storage.prototype.setItem; let posSalva = false, erroSaiu = false;
    Storage.prototype.setItem = function (k, v) { if (k === 'mappo_checkin_locais') throw new DOMException('cheio', 'QuotaExceededError'); return orig.call(this, k, v); };
    try { salvarPosicao({ coords: { latitude: -16.5, longitude: -49.1, accuracy: 10 } }, 'fixo'); posSalva = !!_obj(localStorage.getItem('mappo_locations'))['Joao Campo']; }
    catch (e) { erroSaiu = true; } finally { Storage.prototype.setItem = orig; }
    fbReady = false;
    return { umCheckin, cheio, estranho, posSalva, erroSaiu };
  });
  console.log('   ', JSON.stringify(r12));
  assert(r12.umCheckin.n === 1 && r12.umCheckin.w <= 2, 'um check-in sobe e o aparelho PARA de gravar (gravou ' + r12.umCheckin.w + ' vezes em 3 s)');
  assert(r12.cheio.extra <= 1, 'aparelho com check-in antigo que a nuvem ja podou nao fica regravando (' + r12.cheio.extra + ' gravacoes a mais)');
  assert(r12.cheio.n <= 50 && !r12.cheio.antigoFica, 'o documento guarda so os check-ins mais recentes (' + r12.cheio.n + '), o mais antigo sai');
  assert(r12.estranho === 'formato-futuro', 'checkins em formato que esta versao nao conhece fica como esta na nuvem');
  assert(r12.posSalva && !r12.erroSaiu, 'aparelho sem espaco: a posicao do check-in ainda e salva, sem erro');
  await pg2.close();

  assert(erros.length === 0, 'nenhum erro de pagina (' + erros.join(' | ') + ')');
  console.log('\nTODOS OS CHECKS PASSARAM.');
  await b.close(); srv.close();
})().catch(e => { console.error(e.message); process.exit(1); });
