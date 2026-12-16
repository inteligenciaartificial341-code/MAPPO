/* Lixeira nos relatorios VRF, e a marca de exclusao que sobrevive ao merge.
   Pedido do proprietario em 15/12/2026: "o relatorio nao e apagavel... vai ficar cheio de
   relatorio antigo. Tem que ter um botaozinho de lixeirinha".
   mappo_vrf_relatorios e APPEND_LISTS: o merge junta nuvem + local e nunca remove, entao
   apagar do array e ilusao (volta no merge seguinte). A exclusao e uma MARCA (removida:true),
   o mesmo mecanismo de removerNotaFinanceira.
   DEFEITO ACHADO NO CAMINHO (16/12/2026): _mergeLista ficava com a PRIMEIRA copia de cada id, e
   a nuvem vem primeiro nos dois pontos de chamada (push e pull). A marca feita aqui perdia para
   a copia sem marca da nuvem -- a nota financeira excluida voltava. A marca agora e UNIAO:
   removida em qualquer lado, removida no resultado. */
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
  pg.on('dialog', d => d.accept());
  await pg.goto('http://localhost:' + srv.address().port + '/', { waitUntil: 'load' });
  await pg.waitForTimeout(300);

  console.log('\n=== CHECK 1: a marca de exclusao sobrevive ao merge, nos dois sentidos ===');
  const r1 = await pg.evaluate(() => {
    const semMarca = { prestador: 'Joao', data: '2026-12-01', hora: '10:00', valor: 100, obs: '' };
    const comMarca = Object.assign({}, semMarca, { removida: true });
    const outro = { prestador: 'Maria', data: '2026-12-02', hora: '11:00', valor: 50, obs: '' };
    const nuvemPrimeiro = _mergeLista([semMarca, outro], [comMarca]);
    const localPrimeiro = _mergeLista([comMarca], [semMarca, outro]);
    return {
      a: nuvemPrimeiro.length, aMarca: nuvemPrimeiro.find(x => x.prestador === 'Joao').removida === true,
      b: localPrimeiro.length, bMarca: localPrimeiro.find(x => x.prestador === 'Joao').removida === true,
      outroIntacto: !nuvemPrimeiro.find(x => x.prestador === 'Maria').removida
    };
  });
  console.log('   ', JSON.stringify(r1));
  assert(r1.aMarca, 'nuvem SEM marca + aparelho COM marca: continua removida (era o defeito)');
  assert(r1.bMarca, 'ordem invertida: continua removida');
  assert(r1.a === 2 && r1.b === 2, 'nao duplica: a copia marcada substitui a sem marca');
  assert(r1.outroIntacto, 'item que ninguem apagou continua sem marca');

  console.log('\n=== CHECK 2: ausencia NAO e exclusao (regra do CLAUDE.md) ===');
  const r2 = await pg.evaluate(() => _mergeLista([{ prestador: 'A', data: 'd', hora: 'h' }], []).length);
  assert(r2 === 1, 'item que so existe na nuvem sobrevive a um aparelho que nao o tem');

  await pg.evaluate(() => {
    session = { perfil: 'gestor', nome: 'Paulo', uid: 'u', role: 'Gestor', workspaceId: 'ws' };
    _gravarTourVisto(); _tourEntrarView = () => {}; entrarApp();
    const s = document.getElementById('splashScreen'); if (s) s.remove();
    fbReady = false; WORKSPACE = 'ws';
    vrfObras = [{ id: 'ob1', nome: 'Obra Hidrolandia', andares: [{ id: 'a1', nome: 'Terreo' }], metaData: '', missao: { porAndar: {}, andarIdx: 0 } }]; vrfObraAtualId = 'ob1';
    vrfRelatorios = [
      { data: '2026-07-04', responsavel: 'Carlos Silva', obs: 'chegamos atrasados', pct: 11, obraId: 'ob1' },
      { data: '2026-11-21', responsavel: 'Paulo Henrique', obs: "tudo executado <b>ok</b> d'agua", pct: 85, obraId: 'ob1' }
    ];
    localStorage.setItem('mappo_vrf_relatorios', JSON.stringify(vrfRelatorios));
    nav('vrf-relatorios');
  });
  await pg.waitForTimeout(300);

  console.log('\n=== CHECK 3: gestor ve uma lixeira por relatorio ===');
  const r3 = await pg.evaluate(() => ({
    itens: document.querySelectorAll('#contentArea .vrf-rel-item').length,
    lixeiras: [...document.querySelectorAll('#contentArea .vrf-rel-item button')].filter(x => /vrfRemoverRelatorio/.test(x.getAttribute('onclick') || '')).length,
    rotulo: (document.querySelector('#contentArea .vrf-rel-item button') || {}).getAttribute ? document.querySelector('#contentArea .vrf-rel-item button').getAttribute('aria-label') : null
  }));
  console.log('   ', JSON.stringify(r3));
  assert(r3.itens === 2 && r3.lixeiras === 2, '2 relatorios, 2 lixeiras');
  assert(!!r3.rotulo, 'a lixeira tem nome para leitor de tela (aria-label)');

  console.log('\n=== CHECK 4: apagar marca (nao tira do array), some da tela e fica gravado ===');
  const r4 = await pg.evaluate(() => {
    const bt = [...document.querySelectorAll('#contentArea .vrf-rel-item')]
      .find(x => /Paulo Henrique/.test(x.textContent)).querySelector('button');
    bt.click();
    const gravado = JSON.parse(localStorage.getItem('mappo_vrf_relatorios'));
    return {
      naTela: [...document.querySelectorAll('#contentArea .vrf-rel-item')].map(x => x.textContent.replace(/\s+/g, ' ').trim()),
      noArray: vrfRelatorios.length, gravadoMarcado: gravado.filter(r => r.removida).length,
      quem: (gravado.find(r => r.removida) || {}).responsavel
    };
  });
  console.log('   ', JSON.stringify(r4));
  assert(r4.naTela.length === 1 && /Carlos Silva/.test(r4.naTela[0]), 'so o relatorio do Carlos continua na tela');
  assert(r4.noArray === 2, 'o relatorio NAO saiu do array (append-only: so marca)');
  assert(r4.gravadoMarcado === 1 && r4.quem === 'Paulo Henrique', 'a marca foi GRAVADA no relatorio certo');

  console.log('\n=== CHECK 5: um sync com a copia antiga da nuvem nao ressuscita ===');
  const r5 = await pg.evaluate(() => {
    const nuvem = vrfRelatorios.map(r => { const c = Object.assign({}, r); delete c.removida; delete c.removidaEm; delete c.removidaPor; return c; });
    vrfRelatorios = _mergeLista(nuvem, vrfRelatorios);
    renderView('vrf-relatorios');
    return document.querySelectorAll('#contentArea .vrf-rel-item').length;
  });
  assert(r5 === 1, 'depois do merge com a nuvem sem marca, continua 1 relatorio na tela');

  console.log('\n=== CHECK 6: o resumo do painel VRF nao conta o apagado ===');
  const r6 = await pg.evaluate(() => { nav('vrf'); return (document.querySelector('.vrf-rel-resumo-info strong') || {}).textContent || ''; });
  console.log('    resumo:', r6);
  assert(/^1 relat/.test(r6), 'o painel diz "1 relatorio", nao 2');

  console.log('\n=== CHECK 7: tecnico nao ve lixeira ===');
  const r7 = await pg.evaluate(() => {
    session.perfil = 'tecnico'; renderView('vrf-relatorios');
    const n = document.querySelectorAll('#contentArea .vrf-rel-item button').length;
    const alvo = vrfRelatorios.find(r => !r.removida);
    vrfRemoverRelatorio(_idAppend(alvo), vrfRelatorios.indexOf(alvo)); // chamada direta, sem a tela
    return { n, marcou: !!alvo.removida };
  });
  assert(r7.n === 0, 'tecnico: nenhuma lixeira');
  assert(!r7.marcou, 'tecnico chamando a funcao direto nao apaga (a guarda e na funcao, nao so na tela)');

  console.log('\n=== CHECK 8: aspas e HTML no texto nao quebram o botao nem viram HTML ===');
  const r8 = await pg.evaluate(() => {
    session.perfil = 'gestor';
    vrfRelatorios.forEach(r => { delete r.removida; });
    renderView('vrf-relatorios');
    return { b: !!document.querySelector('#contentArea .vrf-rel-item b'), n: document.querySelectorAll('#contentArea .vrf-rel-item').length };
  });
  assert(!r8.b && r8.n === 2, "obs com <b> e d'agua aparece como texto e o cartao renderiza");

  /* revisor-bordas, 16/12/2026: relatorio antigo nao tem hora; dois do mesmo dia, mesmo
     responsavel e obs vazia tem o MESMO id, e o find() marcava o primeiro do array -- o
     clique na linha 85% apagava a de 11%. */
  console.log('\n=== CHECK 9: gemeos (mesmo id) -- a lixeira apaga a LINHA clicada ===');
  const r9 = await pg.evaluate(() => {
    vrfRelatorios = [
      { data: '2026-12-16', responsavel: 'Prestador', obs: '', pct: 11, obraId: 'ob1' },
      { data: '2026-12-16', responsavel: 'Prestador', obs: '', pct: 85, obraId: 'ob1' }
    ];
    renderView('vrf-relatorios');
    const linha = [...document.querySelectorAll('#contentArea .vrf-rel-item')].find(x => /85%/.test(x.textContent));
    linha.querySelector('button').click();
    return vrfRelatorios.filter(r => r.removida).map(r => r.pct);
  });
  assert(r9.length === 1 && r9[0] === 85, 'clicou no 85%, marcou o 85% (antes marcava o 11%)');

  console.log('\n=== CHECK 10: relatorio novo tem hora, e dois no mesmo dia sobrevivem ao merge ===');
  const r10 = await pg.evaluate(async () => {
    session.perfil = 'tecnico';
    const f = document.createElement('div');
    f.innerHTML = '<input id="vrfRespNome" value="Carlos"><textarea id="vrfObs"></textarea>';
    document.body.appendChild(f);
    vrfRelatorios = [];
    vrfEnviarRelatorio();
    await new Promise(r => setTimeout(r, 1100)); // outro segundo
    vrfEnviarRelatorio();
    f.remove(); session.perfil = 'gestor';
    return { horas: vrfRelatorios.map(r => r.hora), merge: _mergeLista(vrfRelatorios.slice(0, 1), vrfRelatorios).length };
  });
  console.log('   ', JSON.stringify(r10));
  assert(r10.horas.every(h => /^\d{2}:\d{2}:\d{2}$/.test(h || '')), 'relatorio novo grava a hora');
  assert(r10.merge === 2, 'dois relatorios do mesmo tecnico no mesmo dia nao se fundem no merge');

  console.log('\n=== CHECK 11: palavra longa na obs nao empurra a lixeira para fora (320px) ===');
  await pg.setViewportSize({ width: 320, height: 568 });
  const r11 = await pg.evaluate(() => {
    vrfRelatorios = [{ data: '2026-12-16', hora: '10:00:00', responsavel: 'Prestador', obs: 'https://exemplo.com/' + 'a'.repeat(80), pct: 40, obraId: 'ob1' }];
    renderView('vrf-relatorios');
    const bt = document.querySelector('#contentArea .vrf-rel-item button');
    const card = bt.closest('.card').getBoundingClientRect(), r = bt.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    return { dentro: r.right <= card.right + 0.5 && r.left >= card.left, alcanca: document.elementFromPoint(cx, cy) && bt.contains(document.elementFromPoint(cx, cy)) };
  });
  assert(r11.dentro, 'a lixeira fica dentro do cartao');
  assert(r11.alcanca, 'o centro da lixeira recebe o toque (elementFromPoint)');

  console.log('\n=== erros de pagina ==='); console.log(erros.length ? erros : '(nenhum)');
  assert(erros.length === 0, 'nenhum erro de pagina');
  await b.close(); srv.close();
  console.log('\nTODOS OS CHECKS PASSARAM.');
})().catch(e => { console.error('\n' + e.message); process.exit(1); });
