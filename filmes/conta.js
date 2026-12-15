/* ===== CONTA DA FAMÍLIA: login por código no e-mail + checagem da assinatura =====
   Usa o Supabase (login e lista de assinantes). A Kiwify avisa o Supabase quando alguém paga.
   Sem configuração (conta-config.js vazio), tudo fica liberado como antes. */
(function(){
  const C = window.BP_CONTA || {};
  const ON = !!(C.SUPABASE_URL && C.SUPABASE_ANON_KEY);
  const KEY = 'bp_conta', OFFLINE_DIAS = 7;
  const cache = () => { try{ return JSON.parse(localStorage.getItem(KEY) || 'null'); }catch(e){ return null; } };
  const setCache = o => { try{ o ? localStorage.setItem(KEY, JSON.stringify(o)) : localStorage.removeItem(KEY); }catch(e){} };
  const pageId = () => (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index';
  const noPeriodo = id => { const per = (C.GRATIS_PERIODO || {})[id]; if(!per) return false; const t = Date.now(); return t >= Date.parse(per[0]) && t < Date.parse(per[1]); };
  const isFree = id => !ON || (C.GRATIS || []).includes(id) || noPeriodo(id);
  // assinante = o servidor confirmou nos últimos 7 dias (funciona sem internet nesse período)
  const isSub = () => { if(!ON) return true; const c = cache(); return !!(c && c.ativo && Date.now() < (c.ate || 0)); };
  let sbP = null;
  function sb(){
    if(!ON) return Promise.resolve(null);
    if(sbP) return sbP;
    sbP = new Promise((res, rej) => {
      const make = () => res(window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY, { auth:{ persistSession:true, storageKey:'bp_sessao' } }));
      if(window.supabase) return make();
      const s = document.createElement('script');
      // primeiro a cópia do próprio site (mais rápida e não depende de outro servidor); se falhar, tenta o CDN
      s.src = 'vendor/supabase-2.45.4.js';
      s.onload = make;
      s.onerror = () => {
        const s2 = document.createElement('script');
        s2.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js';
        s2.onload = make; s2.onerror = () => { sbP = null; window.BP_LOGIN_ERRO = 'motor'; rej(new Error('sem internet')); };
        document.head.appendChild(s2);
      };
      document.head.appendChild(s);
    });
    return sbP;
  }
  function ativoDe(row){
    if(!row) return false;
    const futuro = row.expira_em ? new Date(row.expira_em) > new Date() : true;
    if(row.status === 'ativo') return futuro;
    if(row.status === 'cancelado') return !!row.expira_em && futuro; // cancelou: vale até o fim do período pago
    return false;
  }
  async function refresh(){
    const s = await sb(); if(!s) return null;
    const { data:{ session } } = await s.auth.getSession();
    if(!session){ window.BP_LOGIN_ERRO = /[?&#](code|access_token)=/.test(location.href) ? 'volta-sem-sessao' : 'sem-sessao'; setCache(null); return null; }
    const email = (session.user.email || '').toLowerCase();
    const { data, error } = await s.from('assinantes').select('status,plano,expira_em').eq('email', email).maybeSingle();
    if(error){ window.BP_LOGIN_ERRO = 'consulta: ' + (error.code || error.message || ''); return cache(); }
    const o = { email, ativo: ativoDe(data), status: data ? data.status : 'sem_assinatura', plano: data && data.plano, expira: data && data.expira_em, ate: Date.now() + OFFLINE_DIAS*864e5 };
    setCache(o); return o;
  }
  async function sendCode(email){ const s = await sb(); const { error } = await s.auth.signInWithOtp({ email: email.trim().toLowerCase(), options:{ shouldCreateUser:true } }); if(error) throw error; }
  async function verify(email, code){ const s = await sb(); const { error } = await s.auth.verifyOtp({ email: email.trim().toLowerCase(), token: code.trim(), type:'email' }); if(error) throw error; return refresh(); }
  // Entrar com Google: volta para a mesma página já conectado
  async function google(volta){ const s = await sb(); const { error } = await s.auth.signInWithOAuth({ provider:'google', options:{ redirectTo: volta || location.href.split('#')[0], queryParams:{ prompt:'select_account' } } }); if(error) throw error; }
  async function logout(){ try{ const s = await sb(); if(s) await s.auth.signOut(); }catch(e){} setCache(null); }
  // Erro de login que volta do Google/Supabase no endereço (ex.: ?error=...&error_description=OAuth+state+has+expired):
  // mostra um aviso simples, com botão para tentar de novo, e limpa o endereço.
  (function avisoErroLogin(){
    let q, h;
    try{ q = new URLSearchParams(location.search); h = new URLSearchParams(location.hash.replace(/^#/, '')); }catch(e){ return; }
    const erro = q.get('error') || h.get('error') || q.get('error_code') || h.get('error_code');
    if(!erro) return;
    const desc = (q.get('error_description') || h.get('error_description') || '') + ' ' + (q.get('error_code') || h.get('error_code') || '');
    const msg = /expired|state|timeout|vencid/i.test(desc) ? 'O login demorou demais e não foi concluído. É só tentar de novo.'
              : /access_denied|cancel/i.test(desc + erro) ? 'O login foi cancelado. Quando quiser, é só tentar de novo.'
              : 'Não conseguimos concluir o login. Tente de novo.';
    try{
      ['error','error_code','error_description','state','code'].forEach(k => q.delete(k));
      const qs = q.toString(); history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
    }catch(e){}
    const mostrar = () => {
      if(document.getElementById('bpErroLogin')) return;
      const d = document.createElement('div'); d.id = 'bpErroLogin'; d.setAttribute('role', 'alert');
      d.style.cssText = 'position:fixed;left:50%;top:16px;transform:translateX(-50%);z-index:100000;width:min(440px,calc(100% - 32px));background:#fff;color:#2B3A55;border-radius:20px;padding:16px 18px;box-shadow:0 10px 30px rgba(43,58,85,.25),0 0 0 3px #FFC93C;font:700 16px/1.4 Nunito,system-ui,sans-serif;display:grid;gap:12px';
      const naEntrar = pageId() === 'entrar';
      d.innerHTML = '<div>⚠️ ' + msg + '</div><div style="display:flex;gap:8px;flex-wrap:wrap">'
        + (naEntrar ? '' : '<a href="entrar.html" style="flex:1;min-height:44px;display:grid;place-items:center;border-radius:999px;background:#E8631A;color:#fff;text-decoration:none;font-weight:800">Tentar de novo</a>')
        + '<button type="button" style="flex:1;min-height:44px;border:0;border-radius:999px;background:#EEF3F8;color:#2B3A55;font:800 15px Nunito,sans-serif;cursor:pointer">' + (naEntrar ? 'Ok, vou tentar de novo' : 'Fechar') + '</button></div>';
      d.querySelector('button').onclick = () => d.remove();
      document.body.appendChild(d);
    };
    if(document.body) mostrar(); else document.addEventListener('DOMContentLoaded', mostrar);
  })();

  window.BPConta = { ON, isFree, isSub, refresh, sendCode, verify, google, logout, cache, pageId, config: C };
  // portão: página paga sem assinatura → página "Assinar" (e volta depois)
  // Tem login guardado (ou acabou de voltar do Google) mas a página ainda não sabe? Confere antes de trancar.
  const temSessao = () => { try{ return !!localStorage.getItem('bp_sessao'); }catch(e){ return false; } };
  const voltaLogin = /[?&#](code|access_token)=/.test(location.href);
  const assinar = 'assinar.html?de=' + encodeURIComponent(pageId());
  if(ON && !isFree(pageId()) && !isSub()){
    if(temSessao() || voltaLogin){
      document.documentElement.style.visibility = 'hidden';
      refresh().then(o => { if(o && o.ativo){ document.documentElement.style.visibility = ''; location.reload(); } else location.replace(assinar); })
               .catch(() => location.replace(assinar));
    } else location.replace(assinar);
  }
  else if(ON && pageId() !== 'entrar' && (cache() || temSessao() || voltaLogin) && navigator.onLine !== false){
    // atualiza em segundo plano; se a assinatura mudou (ex.: acabou de entrar), recarrega para destrancar os filmes
    const antes = isSub();
    refresh().then(o => { if(!!(o && o.ativo) !== antes) location.reload(); }).catch(()=>{});
  }
})();
