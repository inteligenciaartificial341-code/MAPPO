/* Entrada do VRF pelas caixinhas das obras, e "Nova obra" sempre alcancavel.
   Pedido do proprietario em 15/12/2026: "tinha pedido para adicionar mais de uma obra, ate
   entao so tem uma... quando tiver 2, 3 ou 4 simultaneas, a gente tem que poder adicionar.
   Em configuracoes nao tem como... vai ter a caixinha de Hidrolandia, a caixinha de Juazeiro,
   onde clicando a gente consegue entrar na obra".
   CAUSA (verificada): o app ja suportava varias obras (Story 13), mas o botao "Nova obra" so
   existia em renderVRFobras(), e essa tela so aparecia com 2+ obras -- com 1, o app pulava
   direto para o painel e o botao "Trocar obra" tambem so nascia com 2+. Com uma obra, nao
   havia caminho nenhum para criar a segunda. */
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
    fbReady = false; WORKSPACE = 'ws'; _avisouSessaoExpirada = true;
    vrfObras = [{ id: 'ob1', nome: 'OBRA HIDROLANDIA', endereco: '', andares: [{ id: 'a1', nome: 'Terreo' }], metaData: '', missao: { porAndar: {}, andarIdx: 0 } }];
    vrfObraAtualId = 'ob1';
    nav('dashboard');
  });
  const tela = () => pg.evaluate(() => ({
    view: currentView,
    cards: [...document.querySelectorAll('#contentArea .vrf-andar-lista-card .vrf-al-nome')].map(x => x.textContent.trim()),
    novaObra: !![...document.querySelectorAll('#contentArea button')].find(x => /vrfNovaObraModal/.test(x.getAttribute('onclick') || '')),
    paraObras: [...document.querySelectorAll('#contentArea button')].filter(x => /nav\('vrf-obras'\)/.test(x.getAttribute('onclick') || '')).map(x => x.textContent.trim()),
    sub: document.getElementById('topSub').textContent
  }));

  console.log('\n=== CHECK 1: gestor com UMA obra entra no VRF pelas caixinhas ===');
  await pg.evaluate(() => nav('vrf'));
  const r1 = await tela();
  console.log('   ', JSON.stringify(r1));
  assert(r1.view === 'vrf-obras', 'entrar no Sistema VRF de fora abre a lista de obras (antes pulava para o painel)');
  assert(r1.cards.length === 1 && r1.cards[0] === 'OBRA HIDROLANDIA', 'a caixinha da obra aparece');
  assert(r1.novaObra, 'o botao "Nova obra" esta na tela');
  const ativo = await pg.evaluate(() => (document.querySelector('.nav-item.active') || {}).dataset ? document.querySelector('.nav-item.active').dataset.view : null);
  assert(ativo === 'vrf', 'o item "Sistema VRF" do menu lateral fica marcado na lista de obras');

  console.log('\n=== CHECK 2: tocar na caixinha entra na obra ===');
  await pg.evaluate(() => document.querySelector('#contentArea .vrf-andar-lista-card').click());
  const r2 = await tela();
  assert(r2.view === 'vrf', 'abriu o painel da obra');
  assert(r2.paraObras.length === 1, 'dentro do painel ha um botao para voltar as obras, mesmo com uma so (antes so com 2+)');

  console.log('\n=== CHECK 3: dentro do VRF, a aba "Painel VRF" nao manda de volta para a lista ===');
  await pg.evaluate(() => { nav('vrf-relatorios'); nav('vrf'); });
  assert((await tela()).view === 'vrf', 'Painel VRF continua sendo o painel');

  console.log('\n=== CHECK 4: o topo das abas diz qual obra esta aberta ===');
  await pg.evaluate(() => nav('vrf-relatorios'));
  const r4 = await tela();
  assert(/OBRA HIDROLANDIA/.test(r4.sub), 'Relatorios VRF mostra o nome da obra no subtitulo');

  console.log('\n=== CHECK 5: criar a segunda obra e ver as duas caixinhas ===');
  const r5 = await pg.evaluate(() => {
    nav('vrf-obras'); vrfNovaObraModal();
    document.getElementById('vrfNovaObraNome').value = 'OBRA JUAZEIRO';
    vrfCriarObra();
    const criada = vrfObras.length;
    nav('dashboard'); nav('vrf');
    return { criada, view: currentView,
      cards: [...document.querySelectorAll('#contentArea .vrf-andar-lista-card .vrf-al-nome')].map(x => x.textContent.trim()) };
  });
  console.log('   ', JSON.stringify(r5));
  assert(r5.criada === 2, 'a obra nova foi criada');
  assert(r5.view === 'vrf-obras' && r5.cards.length === 2, 'entrando de novo: duas caixinhas');
  assert(r5.cards.includes('OBRA JUAZEIRO') && r5.cards.includes('OBRA HIDROLANDIA'), 'Hidrolandia e Juazeiro');

  console.log('\n=== CHECK 6: Configuracoes tem "Nova obra" ===');
  const r6 = await pg.evaluate(() => {
    nav('config');
    return !![...document.querySelectorAll('#contentArea button')].find(x => /vrfNovaObraModal/.test(x.getAttribute('onclick') || ''));
  });
  assert(r6, 'Configuracoes tem o botao "Nova obra"');
  const r6b = await pg.evaluate(() => {
    const linha = [...document.querySelectorAll('#contentArea .set-row')].find(x => /OBRA JUAZEIRO/.test(x.textContent));
    linha.click();
    return { view: currentView, obra: (vrfObraAtual() || {}).nome };
  });
  assert(r6b.view === 'vrf' && r6b.obra === 'OBRA JUAZEIRO', 'tocar na obra em Configuracoes abre o painel DELA (nao a lista)');
  const r6c = await pg.evaluate(() => {
    nav('config'); vrfNovaObraModal();
    document.getElementById('vrfNovaObraNome').value = 'OBRA TERCEIRA';
    vrfCriarObra();
    return { view: currentView, obra: (vrfObraAtual() || {}).nome };
  });
  assert(r6c.view === 'vrf' && r6c.obra === 'OBRA TERCEIRA', 'criar obra em Configuracoes abre o painel da obra nova');

  console.log('\n=== CHECK 7: tecnico com uma obra liberada continua entrando direto ===');
  const r7 = await pg.evaluate(() => {
    tecnicos = [{ id: 't1', nome: 'Joao', ativo: true, modulos: { split: true, vrfObras: ['ob1'] } }];
    session = { perfil: 'tecnico', nome: 'Joao', uid: 't', role: 'Tecnico', workspaceId: 'ws' };
    entrarApp(); nav('home'); nav('vrf');
    return currentView;
  });
  assert(r7 === 'vrf', 'tecnico: sem lista no meio, vai direto para a obra dele');

  console.log('\n=== erros de pagina ==='); console.log(erros.length ? erros : '(nenhum)');
  assert(erros.length === 0, 'nenhum erro de pagina');
  await b.close(); srv.close();
  console.log('\nTODOS OS CHECKS PASSARAM.');
})().catch(e => { console.error('\n' + e.message); process.exit(1); });
