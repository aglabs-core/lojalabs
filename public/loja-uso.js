// Medição exclusiva das duas páginas públicas. Nenhum SDK de anúncios.
(() => {
  'use strict';
  const pagina = location.pathname;
  const loja = pagina === '/figurinhas/';
  if (location.origin !== 'https://lojalabs.com.br' || (!loja && pagina !== '/posts-para-loja/')) return;
  const id = 'G-QGMEW8RXQW';
  const key = 'll:estatisticas:v1';
  const query = new URLSearchParams(location.search);
  const qa = query.get('ll_validar') === '1';
  const optOut = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1';
  const posicoes = new Set(['topo','area','galeria','oferta','fixo','rodape','ficha']);
  const eventos = new Map([
    ['abrir_arte_lojas','fig_arte'],['abrir_arte_consultorios','fig_arte'],['abrir_arte_advocacia','fig_arte'],
    ['ouvir_audio','fig_audio'],['audio_completo','fig_audio_fim'],['clique_amostra','fig_amostra'],
    ['copiar_texto','fig_copia'],['copiar_bonus','fig_copia_bonus'],['ver_bonus','fig_bonus'],
    ['ver_conversa','fig_conversa'],['exemplo','fig_exemplo']
  ]);
  let aceito = false, iniciou = false, origem = {}, anterior = null;
  const fila = window.llLojaDados = window.llLojaDados || [];
  function tag() { fila.push(arguments); }
  function salvo() {
    try {
      const atual=localStorage.getItem(key);
      if (atual!==null) return atual;
      for(let i=0;i<localStorage.length;i++){
        const k=localStorage.key(i);
        if(k?.startsWith('ag-cookies-v1:') && JSON.parse(localStorage.getItem(k))?.analytics===false) return 'nao';
      }
    } catch { /* Não presumir consentimento. */ }
    return null;
  }
  // Só o código já autorizado pela lista fechada da própria página.
  const campanha = document.querySelector('script[data-entrada-loja]')?.dataset.entradaLoja;
  if (campanha) {
    const p = new URLSearchParams(campanha);
    if (['utm_source','utm_medium','utm_campaign','utm_content'].every(k=>/^[a-z0-9_-]{1,45}$/.test(p.get(k) || ''))
        && !/consultorios|advocacia/.test(p.get('utm_campaign'))) {
      origem = {campaign_source:p.get('utm_source'), campaign_medium:p.get('utm_medium'),
        campaign_name:p.get('utm_campaign'),campaign_content:p.get('utm_content')};
    }
  }
  // O título e a URL são constantes por página. Não ler a legenda ou o formulário.
  const dados = {page_location:location.origin + pagina, page_title:loja?'Figurinhas':'Oficina', page_referrer:''};
  function enviar(nome) {
    if (!aceito || optOut || window['ga-disable-'+id]) return;
    // O modo de conferência nunca cria intenção comercial.
    tag('event', qa ? 'loja_teste' : nome, {send_to:id,...dados,...(qa?{debug_mode:true,etapa_teste:nome}:{})});
  }
  function parar() {
    aceito = false;
    window['ga-disable-'+id] = true;
    let cookies='';
    try { cookies=document.cookie; } catch { return; }
    for (const pair of cookies.split(';')) {
      const n = pair.split('=')[0].trim();
      if (n==='_ga_QGMEW8RXQW') {
        for(const dominio of ['', '; Domain=lojalabs.com.br'])
          document.cookie=n+'=; Path=/; Max-Age=0; SameSite=Lax; Secure'+dominio;
      }
      if (/^(?:llf|llteste)_+ga(?:_QGMEW8RXQW)?$/.test(n))
        document.cookie = n+'=; Path=/; Max-Age=0; SameSite=Lax; Secure';
    }
  }
  function iniciar() {
    if (optOut || aceito) return;
    aceito = true;
    window['ga-disable-'+id] = false;
    if (iniciou) return;
    iniciou = true;
    // O carregador pode criar a primeira visualização antes de processar config.
    // Aplicar as restrições também ao escopo global, antes de iniciar a biblioteca.
    const padrao = {...dados,...origem,send_page_view:false,allow_google_signals:false,
      allow_ad_personalization_signals:false,ignore_referrer:true,
      cookie_prefix:qa?'llteste':'llf',cookie_domain:'none',cookie_expires:60*60*24*90,cookie_update:false,
      ...(qa?{debug_mode:true, cookie_expires:60}:{})};
    tag('set',padrao);
    tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    tag('set','ads_data_redaction',true);
    tag('js',new Date());
    tag('config',id,padrao);
    enviar('page_view');
    const s=document.createElement('script');
    s.async=true;s.referrerPolicy='no-referrer';
    s.src='https://www.googletagmanager.com/gtag/js?id='+id+'&l=llLojaDados';
    document.head.append(s);
  }
  const aviso=document.createElement('aside');
  aviso.id='ll-escolha';
  aviso.setAttribute('aria-labelledby','ll-pergunta');
  aviso.innerHTML='<strong id="ll-pergunta">Podemos medir o uso desta página?</strong><p>Com sua permissão, o Google Analytics registra visitas e cliques para melhorarmos a loja. Você pode mudar de ideia no rodapé.</p><div><button type="button">Recusar</button><button type="button">Aceitar</button></div>';
  const estilo=document.createElement('style');
  estilo.textContent=`
    #ll-escolha{box-sizing:border-box;position:fixed;z-index:60;left:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));width:min(338px,calc(100% - 20px));max-height:calc(100dvh - 24px);overflow:auto;padding:14px;background:white;color:#2e2033;border:1px solid #d7cfda;border-radius:16px;box-shadow:0 6px 28px #27123125;text-align:left;font:14px/1.36 system-ui,sans-serif}
    #ll-escolha[hidden]{display:none!important}
    #ll-escolha p{margin:6px 0 10px;font:inherit;color:inherit}
    #ll-escolha div{display:flex;gap:10px}
    #ll-escolha button{cursor:pointer;flex:1;min-height:42px;border:1px solid #806d85;color:#342033;background:#fff;border-radius:10px;font:600 14px system-ui;padding:6px}
    #ll-escolha button:hover{background:#f8f1fa}
    #ll-escolha button:focus-visible,footer .ll-preferencias:focus-visible{outline:3px solid #9960db;outline-offset:2px}
    footer button.ll-preferencias{display:inline-block;border:none;background:none;font:inherit;font-size:14px;color:inherit;text-decoration:underline;text-underline-offset:3px;padding:10px;cursor:pointer}
    #ll-escolha.ll-inline{position:relative;bottom:auto;left:auto;margin:12px 10px;box-shadow:none}
    @media(max-width:540px){#ll-escolha{font-size:13px;padding:12px}}
  `;
  document.head.append(estilo);aviso.hidden=true;document.body.append(aviso);
  const [nao,sim]=aviso.querySelectorAll('button');
  const voltar=()=>{
    aviso.hidden=true;
    if (anterior?.isConnected) anterior.focus({preventScroll:true});
    anterior=null;
  };
  function mostrar(de) {
    anterior=de;
    aviso.classList.remove('ll-inline');document.body.append(aviso);aviso.hidden=false;
    if (de) { nao.focus({preventScroll:true});return; }
    // Em telas curtas o aviso entra no fluxo, sem encobrir um botão ou campo.
    if (loja && location.hash==='#artes' && !document.body.classList.contains('ll-area')) {
      // A navegação por âncora só termina após a carga. Não deixar a escolha na seção anterior.
      if (innerHeight<790 || innerWidth<355) {
        aviso.classList.add('ll-inline');
        document.getElementById('album').after(aviso);
      }
      return;
    }
    const box=aviso.getBoundingClientRect();
    const coberto=Array.from(document.querySelectorAll('main a,header a,main button,main input,main textarea,header button,#sticky.show a')).find(e=>{
      const r=e.getBoundingClientRect();
      return r.width>0&&r.bottom>box.top&&r.top<box.bottom&&r.left<box.right&&r.right>box.left;
    });
    if (coberto) {
      const bloco=coberto.closest('section,header,main') || coberto;
      aviso.classList.add('ll-inline');bloco.after(aviso);
    }
  }
  function escolher(yes) {
    if (!qa) try {localStorage.setItem(key,yes?'sim':'nao');} catch {
      try {localStorage.removeItem(key);} catch { /* Só nesta página. */ }
    }
    voltar();if (yes) iniciar();else parar();
  }
  nao.onclick=()=>escolher(false);sim.onclick=()=>escolher(true);
  if (optOut) {
    aviso.querySelector('strong').textContent='Estatísticas desativadas';
    aviso.querySelector('p').textContent='Estamos respeitando o sinal de privacidade do seu navegador.';
    sim.remove();nao.textContent='Fechar';nao.onclick=voltar;
  }
  for (const rodape of document.querySelectorAll('footer .wrap')) {
    const b=document.createElement('button');b.type='button';b.className='ll-preferencias';b.textContent='Preferências de estatísticas';
    b.onclick=()=>mostrar(b);rodape.append(b);
  }
  window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!aviso.hidden)voltar()});
  const esconderAoRolar=()=>{if(!aviso.hidden&&!anterior&&!aviso.classList.contains('ll-inline')&&!aviso.contains(document.activeElement))voltar()};
  window.addEventListener('wheel',esconderAoRolar,{passive:true});
  window.addEventListener('touchmove',esconderAoRolar,{passive:true});
  window.addEventListener('storage',e=>{
    if(e.key!==null&&e.key!==key&&!e.key?.startsWith('ag-cookies-v1:'))return;
    voltar();if(salvo()==='sim'&&!qa)iniciar();else parar();
  });
  window.addEventListener('pageshow',e=>{if(e.persisted&&!qa&&salvo()!=='sim')parar()});
  if (loja) window.addEventListener('lojalabs_fig',e=>{
    const nome=eventos.get(e.detail?.evento);if (nome) enviar(nome);
  });
  document.addEventListener('click',e=>{
    if(!aceito||!e.isTrusted||!(e.target instanceof Element))return;
    const a=e.target.closest('a[href]');
    if(loja) {
      const pos=a?.dataset.posicao;
      if(posicoes.has(pos)&&a.origin==='https://members.ia.br')enviar('fig_saida_'+pos);
    } else if (a?.matches('.offer a.btn')&&a.pathname==='/figurinhas/') enviar('oficina_oferta');
    else if(e.target.closest('#demo')) enviar('oficina_exemplo');
    else if(e.target.closest('#baixar:not(:disabled)')) enviar('oficina_baixar');
  },true);
  // Sem armazenamento local, a recusa ou o aceite valem só na página atual.
  const valor=salvo();
  if(optOut||valor==='nao')parar();
  else if(valor==='sim'&&!qa)iniciar();
  else mostrar(null);
})();
