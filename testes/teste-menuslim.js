/* O botao ⋮ do cartao do cliente e discreto ("slim"), mas continua facil de tocar.
   Pedido do proprietario em 15/12/2026, olhando a tela de Clientes no celular: "o botao ta
   muito grande, a gente tem que deixar ele pequeno, slim". Era um quadrado de 44x44 com
   borda de 1,5px -- parecia uma caixa vazia ao lado do nome.
   O que se mede: (1) sem borda visivel e sem fundo em repouso; (2) a AREA DE TOQUE continua
   44x44 -- slim e no visual, nao no alvo do dedo (minimo de acessibilidade do app). */
const { chromium, devices } = require('playwright');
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
  const pg = await (await b.newContext({ ...devices['iPhone 12'] })).newPage();
  const erros = []; pg.on('pageerror', e => erros.push(e.message));
  await pg.goto('http://localhost:' + srv.address().port + '/', { waitUntil: 'load' });
  await pg.waitForTimeout(300);
  await pg.evaluate(() => {
    session = { perfil: 'gestor', nome: 'Paulo', uid: 'u', role: 'Gestor', workspaceId: 'ws' };
    _gravarTourVisto(); _tourEntrarView = () => {}; entrarApp();
    const s = document.getElementById('splashScreen'); if (s) s.remove();
    fbReady = true; WORKSPACE = 'ws';
    clientes = [{ id: 'c1', nome: 'Clinica Santa Luzia', endereco: 'Rua 7, 120' }];
    osList = []; manutencoes = [];
    nav('clientes');
  });
  await pg.waitForTimeout(300);

  console.log('\n=== CHECK 1: o ⋮ do cartao existe (controle positivo) ===');
  const m = await pg.evaluate(() => {
    const bt = [...document.querySelectorAll('#contentArea button')]
      .find(x => /menuCliente/.test(x.getAttribute('onclick') || ''));
    if (!bt) return null;
    const cs = getComputedStyle(bt), r = bt.getBoundingClientRect();
    const corBorda = cs.borderTopColor, larguraBorda = parseFloat(cs.borderTopWidth);
    return {
      bordaVisivel: larguraBorda > 0 && !/rgba\(\d+, \d+, \d+, 0\)|transparent/.test(corBorda),
      fundo: cs.backgroundColor, w: r.width, h: r.height
    };
  });
  assert(!!m, 'achou o botao de acoes do cliente');

  console.log('\n=== CHECK 2: visual slim -- sem borda e sem fundo em repouso ===');
  console.log('   ', JSON.stringify(m));
  assert(!m.bordaVisivel, 'o ⋮ nao tem borda visivel (nao parece mais uma caixa)');
  assert(/rgba\(0, 0, 0, 0\)|transparent/.test(m.fundo), 'o ⋮ nao tem fundo em repouso');

  console.log('\n=== CHECK 3: a area de toque continua 44x44 ===');
  assert(m.w >= 44 && m.h >= 44, 'alvo de toque de pelo menos 44x44 px');

  console.log('\n=== erros de pagina ==='); console.log(erros.length ? erros : '(nenhum)');
  assert(erros.length === 0, 'nenhum erro de pagina');
  await b.close(); srv.close();
  console.log('\nTODOS OS CHECKS PASSARAM.');
})().catch(e => { console.error('\n' + e.message); process.exit(1); });
