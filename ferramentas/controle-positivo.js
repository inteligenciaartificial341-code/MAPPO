// Prova automática de que um teste novo PEGA o defeito: roda a suíte contra o app de uma
// versão anterior (padrão: o último commit, HEAD) e exige que ela REPROVE lá.
// Uso: npm run controle -- testes/teste-x.js [versao]
// Sai 0 quando a suíte reprova o código antigo (prova feita) e 1 quando ela passa nos dois
// (o teste não reproduz o defeito — a hipótese está errada). Substitui o passo manual com MAPPO_RAIZ.
const { execSync, spawnSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');

const [suite, versao = 'HEAD'] = process.argv.slice(2);
if (!suite || !fs.existsSync(suite)) {
  console.error('Uso: npm run controle -- testes/teste-x.js [versao]');
  process.exit(2);
}
const raiz = path.resolve(__dirname, '..');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mappo-controle-'));
try {
  // o app inteiro (index.html, sw.js, regras, ícones) como estava na versão pedida
  // o tar roda DENTRO da pasta, sem receber caminho: no Windows ele lia "\6..." do caminho como escape
  execSync(`git -C "${raiz}" archive ${versao} | tar -x`, { cwd: dir, stdio: ['ignore', 'ignore', 'inherit'] });
  const r = spawnSync(process.execPath, [suite], { cwd: raiz, env: { ...process.env, MAPPO_RAIZ: dir }, encoding: 'utf8' });
  const saida = (r.stdout || '') + (r.stderr || '');
  const reprovou = r.status !== 0 || !/TODOS OS CHECKS .*PASSARAM/.test(saida);
  if (reprovou) {
    const motivo = (saida.match(/^.*FALHOU.*$/m) || saida.trim().split('\n').slice(-1))[0];
    console.log(`PROVA OK: ${suite} reprova o app de ${versao}.\n  Motivo: ${motivo.trim()}`);
    console.log('  Confira se o motivo é o defeito que você corrigiu, e não um erro qualquer.');
    process.exit(0);
  }
  console.log(`SEM PROVA: ${suite} passa também no app de ${versao}. O teste não reproduz o defeito.`);
  process.exit(1);
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
}
