// Clubinho do Reino Filmes — funciona sem internet depois do primeiro acesso.
// IMPORTANTE: ao publicar uma versão nova, aumente a VERSAO para os aparelhos baixarem tudo de novo.
const VERSAO='filmes-v51';
const ARQUIVOS=[
  './',
  './ajudante.html',
  './arca.html',
  './assinar.html',
  './bonus.html',
  './bonus/criacao.png',
  './bonus/noe.png',
  './bonus/jose.png','./bonus/jerico.png',
  './bonus/davi.png',
  './bonus/jonas.png',
  './bonus/rute.png',
  './bonus/ester.png','./bonus/moises.png','./bonus/samuel.png',
  './bonus/natal.png',
  './bonus/pesca.png',
  './bonus/tempestade.png',
  './bonus/ovelha.png',
  './bonus/filho.png',
  './bonus/paes.png',
  './bonus/zaqueu.png',
  './bonus/samaritano.png','./bonus/criancas.png',
  './cacapalavras.html',
  './conta-config.js',
  './tema-biblinha.css',
  './biblinha.js',
  './lili.svg',
  './lili-festa.svg',
  './lili-noite.svg',
  './conta.js',
  './vendor/supabase-2.45.4.js',
  './entrar.html',
  './privacidade.html',
  './termos.html',
  './marca/um-projeto-para-fundo-claro.svg',
  './capa-criacao.jpg',
  './capa-davi.jpg',
  './capa-jonas.jpg',
  './capa-natal.jpg',
  './capa-noe.jpg',
  './capa-tempestade.jpg',
  './criacao.html',
  './criancas.html',
  './davi.html',
  './filho.html','./ester.html',
  './index.html',
  './jerico.html',
  './jonas.html',
  './moises.html','./jose.html',
  './musicas.html',
  './musicas-dados.js',
  './especial-natal.html','./especial/especial-natal.jpg',
  './musicas/o-maior-presente.jpg',
  './musicas/vem-pro-clubinho.jpg', // as capas sim; os vídeos .mp4 NÃO entram aqui (são grandes): tocam pela internet
  './marca.html',
  './memoria.html',
  './natal.html',
  './noe.html',
  './ovelha.html',
  './paes.html',
  './pesca.html',
  './pais.html',
  './quiz.html',
  './rute.html',
  './samaritano.html','./samuel.html',
  './tempestade.html',
  './zaqueu.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/icon-180.png'
];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(ARQUIVOS)).catch(()=>{})); self.skipWaiting(); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSAO).map(k=>caches.delete(k))))); self.clients.claim(); });
// Páginas (filmes e jogos): busca a versão mais nova na internet; sem internet, usa a cópia guardada.
// Imagens e ícones: usa a cópia guardada (mais rápido).
// Vídeos (músicas da Lili): o service worker não mexe; o navegador busca direto, em pedaços (Range), sem guardar.
self.addEventListener('fetch',e=>{ if(e.request.method!=='GET') return;
  if(/\.(mp4|webm)$/.test(new URL(e.request.url).pathname)) return;
  const save=r=>{ if(r && (r.ok||r.type==='opaque')){ const cp=r.clone(); caches.open(VERSAO).then(c=>c.put(e.request,cp)); } return r; };
  const page=e.request.mode==='navigate' || /\.(html|js|json)$|\/$/.test(new URL(e.request.url).pathname);
  if(page){ e.respondWith(fetch(e.request,{cache:'no-cache'}).then(save).catch(()=>caches.match(e.request,{ignoreSearch:true}))); return; }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(save))); });
