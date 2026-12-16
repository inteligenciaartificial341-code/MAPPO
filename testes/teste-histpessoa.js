/* Historico de localizacao agrupado por pessoa (item A do O-QUE-FALTA, parte de exibicao).
   Pedido do proprietario em 15/12/2026: "quem fez o check-in esta aparecendo varias vezes o
   nome... tem que ser a caixinha. Quando clica na caixinha, abre a aba dele mostrando quantas
   vezes ele logou." Antes: uma linha por evento, cortada nos 40 mais recentes -- com 20
   tecnicos, o historico de uma pessoa especifica ficava inalcancavel.
   So exibicao: apagar historico continua fora (mappo_localizacao_historico e APPEND_LISTS). */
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
    session = { perfil: 'gestor', nome: 'Paulo', uid: 'u', role: 'Gestor', workspaceId: 'ws' };
    _gravarTourVisto(); _tourEntrarView = () => {}; entrarApp();
    const s = document.getElementById('splashScreen'); if (s) s.remove();
    localizacaoHistorico = [
      { prestador: 'Maria Oliveira', tipo: 'checkin', data: '2026-11-10', hora: '09:00:00' },
      { prestador: 'Paulo Henrique', tipo: 'checkin', data: '2026-11-20', hora: '13:37:27' },
      { prestador: 'Paulo Henrique', tipo: 'ao_vivo', data: '2026-11-17', hora: '23:24:14' },
      { prestador: 'Maria Oliveira', tipo: 'checkin', data: '2026-11-11', hora: '10:00:00' },
      { prestador: 'Paulo Henrique', tipo: 'checkin', data: '2026-10-05', hora: '10:18:47' },
      { prestador: '<img src=x onerror=window.__xss=1>', tipo: 'checkin', data: '2026-09-01', hora: '08:00:00' }
    ];
    const box = document.createElement('div'); box.id = 'histTeste'; document.body.appendChild(box);
    window.__render = () => { box.innerHTML = renderHistoricoLocalizacao(); };
    window.__render();
  });

  console.log('\n=== CHECK 1: uma caixinha por pessoa, nao uma linha por evento ===');
  const r1 = await pg.evaluate(() => {
    const cx = [...document.querySelectorAll('#histTeste details')];
    return cx.map(d => ({ nome: d.dataset.p, resumo: d.querySelector('summary').textContent.replace(/\s+/g, ' ').trim(), open: d.open }));
  });
  console.log('   ', JSON.stringify(r1));
  assert(r1.length === 3, '3 pessoas -> 3 caixinhas (eram 6 linhas soltas)');
  assert(r1[0].nome === 'Paulo Henrique', 'quem tem o evento mais recente vem primeiro');
  assert(/3 registros/.test(r1[0].resumo), 'a caixinha diz quantos registros a pessoa tem (3)');
  assert(/20\/11\/2026/.test(r1[0].resumo), 'a caixinha diz a data do ultimo registro');
  assert(/2 registros/.test(r1[1].resumo), 'Maria: 2 registros');
  assert(r1.every(c => !c.open), 'todas nascem fechadas');

  console.log('\n=== CHECK 2: tocar abre so os eventos daquela pessoa ===');
  const r2 = await pg.evaluate(() => {
    const d = document.querySelector('#histTeste details');
    d.querySelector('summary').click();
    const linhas = [...d.querySelectorAll('.hist-evento')].map(l => l.textContent.replace(/\s+/g, ' ').trim());
    return { open: d.open, linhas };
  });
  console.log('   ', JSON.stringify(r2));
  assert(r2.open, 'a caixinha abriu');
  assert(r2.linhas.length === 3, 'mostra os 3 eventos do Paulo, e so eles');
  assert(/20\/11\/2026/.test(r2.linhas[0]) && /05\/10\/2026/.test(r2.linhas[2]), 'mais recente primeiro dentro da caixinha');
  assert(/GPS ao vivo/.test(r2.linhas[1]) && /Check-in/.test(r2.linhas[0]), 'o tipo do evento continua dito em texto');

  console.log('\n=== CHECK 3: a caixinha aberta continua aberta quando a tela se redesenha (sync) ===');
  const r3 = await pg.evaluate(() => {
    window.__render();
    return [...document.querySelectorAll('#histTeste details')].map(d => d.open);
  });
  assert(r3[0] === true && r3[1] === false, 'depois de redesenhar, a do Paulo segue aberta e a da Maria fechada');
  const r3b = await pg.evaluate(() => {
    document.querySelector('#histTeste details summary').click(); window.__render();
    return document.querySelector('#histTeste details').open;
  });
  assert(r3b === false, 'fechar tambem sobrevive ao redesenho');

  console.log('\n=== CHECK 4: nome vira texto, nunca HTML; sem emoji colorido ===');
  const r4 = await pg.evaluate(() => ({
    xss: !!window.__xss, img: !!document.querySelector('#histTeste img'),
    emoji: /[\u{1F300}-\u{1FAFF}]/u.test(document.getElementById('histTeste').textContent)
  }));
  assert(!r4.xss && !r4.img, 'nome com <img onerror> aparece como texto');
  assert(!r4.emoji, 'nenhum emoji colorido no historico (regra do CLAUDE.md: icone e silhueta)');

  console.log('\n=== CHECK 5: lista vazia continua com a mensagem ===');
  const r5 = await pg.evaluate(() => { localizacaoHistorico = []; return renderHistoricoLocalizacao(); });
  assert(/Nenhum evento de localização/.test(r5), 'sem eventos: mensagem de vazio');

  console.log('\n=== erros de pagina ==='); console.log(erros.length ? erros : '(nenhum)');
  assert(erros.length === 0, 'nenhum erro de pagina');
  await b.close(); srv.close();
  console.log('\nTODOS OS CHECKS PASSARAM.');
})().catch(e => { console.error('\n' + e.message); process.exit(1); });
