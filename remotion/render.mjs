#!/usr/bin/env node
// Render de um post com Remotion (29/11/2026). Uso (na raiz do repositório):
//   node remotion/render.mjs <pasta> tudo        -> tempos+áudio, conferir_cenas.jpg, capa.jpg, video_tiktok.mp4, conferir_video.jpg
//   node remotion/render.mjs <pasta> stills      -> só <pasta>/conferir_cenas.jpg (meio de cada cena + CHECK + cartão)
//   node remotion/render.mjs <pasta> quadro <cena> <quadro_local>  -> <pasta>/quadro.jpg
//   node remotion/render.mjs <pasta> capa        -> <pasta>/capa.jpg (quadro CAPA_QUADRO, padrão 3)
//   node remotion/render.mjs <pasta> video       -> <pasta>/video_tiktok.mp4 (história + cartão final) e conferir_video.jpg
//   opções: --h (versão horizontal 1920x1080, saída em <pasta>-h/), --sem-prep (não refaz tempos.json/mix.wav)
// A pasta precisa ter: historia.py (LINES, FALA_TIKTOK, SFX...), falas.json + voz/l*.wav (motor.py narrar ou eleven.py) e cenas.jsx.
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '..');
const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const flags = new Set(process.argv.slice(2).filter((a) => a.startsWith('--')));
const [pastaArg, cmd = 'tudo', ...resto] = args;
if (!pastaArg) { console.error('uso: node remotion/render.mjs <pasta> tudo|stills|quadro|capa|video [--h] [--sem-prep]'); process.exit(1); }
const pasta = path.resolve(pastaArg);
const hor = flags.has('--h');
const saida = hor ? pasta.replace(/\/$/, '') + '-h' : pasta;
fs.mkdirSync(saida, {recursive: true});

const sh = (bin, a, opt = {}) => execFileSync(bin, a, {stdio: 'inherit', ...opt});

// 1) tempos.json + voz/mix.wav (mesma mixagem de voz/efeitos/trilha do motor antigo)
if (!flags.has('--sem-prep') || !fs.existsSync(path.join(pasta, 'tempos.json'))) {
  const env = {...process.env};
  if (hor) env.MOTOR_H = '1';
  sh('python3', [path.join(RAIZ, 'curiosidades/desenho/remotion_prep.py'), pasta], {env});
}
const tempos = JSON.parse(fs.readFileSync(path.join(pasta, 'tempos.json'), 'utf8'));

// 2) copia cenas.jsx e o áudio (e imagens extras da pasta img/, se houver) para dentro do projeto
if (!fs.existsSync(path.join(pasta, 'cenas.jsx'))) { console.error(`falta ${pasta}/cenas.jsx`); process.exit(1); }
fs.mkdirSync(path.join(AQUI, 'src/post'), {recursive: true});
fs.copyFileSync(path.join(pasta, 'cenas.jsx'), path.join(AQUI, 'src/post/cenas.jsx'));
const pub = path.join(AQUI, 'public/post');
fs.rmSync(pub, {recursive: true, force: true}); fs.mkdirSync(pub, {recursive: true});
if (fs.existsSync(path.join(pasta, 'voz/mix.wav'))) fs.copyFileSync(path.join(pasta, 'voz/mix.wav'), path.join(pub, 'mix.wav'));
else tempos.audio = null;
if (fs.existsSync(path.join(pasta, 'img'))) fs.cpSync(path.join(pasta, 'img'), path.join(pub, 'img'), {recursive: true});

// 3) navegador: o Chromium já instalado na máquina (Playwright); se não houver, o Remotion baixa o dele
let browserExecutable = process.env.REMOTION_CHROME || null;
if (!browserExecutable) {
  try { const req = createRequire(path.join(RAIZ, 'x.js')); browserExecutable = req('playwright').chromium.executablePath(); } catch (e) { /* sem playwright */ }
  if (!browserExecutable) { const pw = '/opt/pw-browsers'; if (fs.existsSync(pw)) { const d = fs.readdirSync(pw).find((x) => x.startsWith('chromium-')); if (d) { const c = path.join(pw, d, 'chrome-linux64/chrome'); if (fs.existsSync(c)) browserExecutable = c; } } }
  if (browserExecutable && !fs.existsSync(browserExecutable)) browserExecutable = null;
}

console.log('empacotando o projeto Remotion...');
const serveUrl = await bundle({entryPoint: path.join(AQUI, 'src/index.jsx'), webpackOverride: (c) => c});
const id = hor ? 'PostH' : 'Post';
const comp = await selectComposition({serveUrl, id, inputProps: tempos, browserExecutable});
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'rmt-'));
const still = async (frame, out, scale = 1) => {
  await renderStill({composition: comp, serveUrl, output: out, frame, inputProps: tempos, browserExecutable, imageFormat: 'jpeg', jpegQuality: 90, scale});
};
const n = tempos.SC.length;
const glob = (si, lf) => tempos.SC[si][0] + lf;
const wt = (si, w) => { const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, ''); const h = (tempos.palavras[si] || []).find((x) => norm(x.w) === norm(w)); return h ? h.f : 0; };

async function stills() {
  const gs = new Set(tempos.SC.map(([a, b]) => Math.floor((a + b) / 2)));
  for (const [si, w, off] of tempos.check || []) gs.add(glob(si, wt(si, w) + off));
  gs.add(tempos.total + tempos.cta - 5);
  const lista = [...gs].sort((a, b) => a - b);
  const files = [];
  for (const [i, g] of lista.entries()) { const f = path.join(tmp, `s${String(i).padStart(3, '0')}.jpg`); await still(g, f, 0.25); files.push(f); }
  const cols = hor ? 4 : 6, rows = Math.ceil(files.length / cols);
  sh('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '1', '-i', path.join(tmp, 's%03d.jpg'), '-vf', `scale=${hor ? '480:270' : '270:480'},tile=${cols}x${rows}:color=white`, '-frames:v', '1', '-q:v', '3', path.join(saida, 'conferir_cenas.jpg')]);
  console.log('quadros:', lista.join(', '), '->', path.join(saida, 'conferir_cenas.jpg'));
}
async function quadro(si, lf) { await still(glob(+si, +lf), path.join(saida, 'quadro.jpg')); console.log('->', path.join(saida, 'quadro.jpg')); }
async function capa() { await still(tempos.capa ?? 3, path.join(saida, 'capa.jpg')); console.log('->', path.join(saida, 'capa.jpg')); }
async function video() {
  const out = path.join(saida, 'video_tiktok.mp4');
  let ult = -1;
  await renderMedia({composition: comp, serveUrl, codec: 'h264', outputLocation: out, inputProps: tempos, browserExecutable, crf: 23, x264Preset: 'medium',
    audioCodec: 'aac', audioBitrate: '192k', pixelFormat: 'yuv420p', concurrency: process.env.RENDER_CONC ? +process.env.RENDER_CONC : 1,   // 1 aba: com 2+ abas o Chromium soltava quadros com faixas repetidas (02-03/12/2026)
    ...(process.env.RENDER_GL ? {chromiumOptions: {gl: process.env.RENDER_GL}} : {}), ...(process.env.RENDER_RANGE ? {frameRange: process.env.RENDER_RANGE.split('-').map(Number)} : {}),
    onProgress: ({progress}) => { const p = Math.floor(progress * 10); if (p !== ult) { ult = p; console.log(`render ${p * 10}%`); } }});
  const dur = parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out]).toString());
  const err = execFileSync('bash', ['-c', `ffmpeg -hide_banner -i "${out}" -vf "freezedetect=n=0.0005:d=0.6,blackdetect" -an -f null - 2>&1 | grep -oE "(freeze_start: [0-9.]+|black_start:[0-9.]+)" || true`]).toString().trim();
  const mb = fs.statSync(out).size / 1e6;
  console.log(`video_tiktok.mp4: ${dur.toFixed(1)}s, ${mb.toFixed(1)} MB`, err ? `AVISO quadro parado/preto em ${err.replace(/\n/g, ', ')}` : 'ok (sem quadro parado ou preto)');
  if (mb > 95) console.log('AVISO: arquivo acima de 95 MB (o GitHub recusa >100 MB): recomprima com ffmpeg -crf 27');
  sh('ffmpeg', ['-y', '-loglevel', 'error', '-i', out, '-vf', hor ? 'fps=1/2,scale=320:180,tile=6x10' : 'fps=1,scale=180:320,tile=8x6', '-frames:v', '1', path.join(saida, 'conferir_video.jpg')]);
}

if (cmd === 'stills') await stills();
else if (cmd === 'quadro') await quadro(resto[0] || 0, resto[1] || 0);
else if (cmd === 'capa') await capa();
else if (cmd === 'video') await video();
else { await stills(); await capa(); await video(); }
fs.rmSync(tmp, {recursive: true, force: true});
console.log('pronto:', saida);
