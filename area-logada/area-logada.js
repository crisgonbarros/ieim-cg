/* IEIM Campo Grande — área logada (funções compartilhadas) */
(function () {
  'use strict';

  // Endereço do App da Web (termina em /exec). Será preenchido após a implantação.
  var API_URL = 'https://script.google.com/macros/s/AKfycbyH0xVurxjSf9M-rJjbSA7vIonuQ5ArWFg1f4shzb7GsBIE_WQ0hOA5m1BWY9DLIc_y/exec';

  var MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

  // Versículos conferidos (Almeida Revista e Corrigida).
  var VERSICULOS = [
    { t: 'O Senhor te abençoe e te guarde; o Senhor faça resplandecer o seu rosto sobre ti, e tenha misericórdia de ti; o Senhor sobre ti levante o seu rosto, e te dê a paz.', r: 'Números 6:24-26' },
    { t: 'O Senhor te guardará de todo o mal; guardará a tua alma. O Senhor guardará a tua entrada e a tua saída, desde agora e para sempre.', r: 'Salmos 121:7-8' },
    { t: 'Confia no Senhor de todo o teu coração, e não te estribes no teu próprio entendimento. Reconhece-o em todos os teus caminhos, e ele endireitará as tuas veredas.', r: 'Provérbios 3:5-6' },
    { t: 'Não temas, porque eu sou contigo; não te assombres, porque eu sou o teu Deus; eu te fortaleço, e te ajudo, e te sustento com a destra da minha justiça.', r: 'Isaías 41:10' },
    { t: 'Este é o dia que fez o Senhor; regozijemo-nos, e alegremo-nos nele.', r: 'Salmos 118:24' }
  ];

  function guardar(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* sem armazenamento */ } }
  function ler(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  function svg(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  var ICONES = {
    inicio: svg('<path d="M3.5 11.2 12 4l8.5 7.2"/><path d="M5.8 9.8V19a1 1 0 0 0 1 1h10.4a1 1 0 0 0 1-1V9.8"/><path d="M10 20v-5h4v5"/>'),
    avisos: svg('<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.6 1.7H4.4z"/><path d="M10 20.6a2.1 2.1 0 0 0 4 0"/>'),
    oracao: svg('<path d="M12 20.2s-7.3-4.5-7.3-10.3A4.1 4.1 0 0 1 12 7.4a4.1 4.1 0 0 1 7.3 2.5c0 5.8-7.3 10.3-7.3 10.3z"/>'),
    biblia: svg('<path d="M5 4.5h10.6A2.4 2.4 0 0 1 18 6.9V20H7.4A2.4 2.4 0 0 1 5 17.6z"/><path d="M5 17.6A2.4 2.4 0 0 1 7.4 15.2H18"/><path d="M10 8.5h4M12 6.5v4"/>'),
    mais: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="18.5" cy="12" r="1.9"/></svg>',
    aniversariantes: svg('<path d="M4 20h16v-6.2a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z"/><path d="M4 16.2c2 1.4 3.4 1.4 4 .6.8-1 2.3-1 3.2 0 .9 1 2.5 1 3.4 0 .8-.9 2.3-.9 3.2.2.5.6 1 .8 2.2.1"/><path d="M12 11.8V8.6"/><path d="M12 3.8c1 1 1.1 2.3 0 3.2-1.1-.9-1-2.2 0-3.2z"/>'),
    cuidado: svg('<circle cx="12" cy="12" r="8.6"/><path d="M8.6 14.2a4.4 4.4 0 0 0 6.8 0"/><path d="M9.2 9.7h.01M14.8 9.7h.01"/>'),
    pix: svg('<rect x="3.2" y="6" width="17.6" height="12.5" rx="3"/><path d="M3.2 10.2h17.6"/><path d="M16.2 14.4h1.6"/>'),
    administracao: svg('<path d="M12 3.4 19 6v5.4c0 4.3-2.9 7.7-7 9.2-4.1-1.5-7-4.9-7-9.2V6z"/><path d="m9 12 2.2 2.2L15.2 10"/>'),
    meusdados: svg('<circle cx="12" cy="8.6" r="3.6"/><path d="M4.8 20c.6-3.8 3.4-5.8 7.2-5.8s6.6 2 7.2 5.8"/>'),
    sugestoes: svg('<path d="M9.5 18.5h5M10 21h4"/><path d="M12 3.2a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.1v.4h5v-.4c0-.8.4-1.5 1.1-2.1A6 6 0 0 0 12 3.2z"/>'),
    membros: svg('<circle cx="12" cy="8.5" r="3"/><path d="M5.5 19c.5-3.6 3-5.4 6.5-5.4s6 1.8 6.5 5.4"/><path d="M4 7h2M18 7h2"/>'),
    solicitacoes: svg('<path d="M7 4.5h7.5L19 9v10.5H7z"/><path d="M14.5 4.5V9H19M9.6 13h6.8M9.6 16.2h4.4"/>'),
    ministerio: svg('<circle cx="9" cy="8.5" r="2.7"/><path d="M3.8 18.5c.4-3 2.5-4.6 5.2-4.6s4.8 1.6 5.2 4.6"/><circle cx="17" cy="9.5" r="2.1"/><path d="M16.2 14.2c2.3-.1 3.8 1.2 4.2 3.6"/>'),
    trilhas: svg('<path d="M5 19c0-3 3-3 3-6s-3-3-3-6a2.5 2.5 0 0 1 5 0c0 3 3 3 3 6s-3 3-3 6"/><circle cx="17" cy="6" r="2.2"/><path d="M17 8.2V14a3 3 0 0 1-3 3"/>'),
    materiais: svg('<path d="M4.5 5.5A1.5 1.5 0 0 1 6 4h4.2c.8 0 1.5.3 1.8.9.3-.6 1-.9 1.8-.9H18a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 18 18h-4.2c-.8 0-1.5.3-1.8.9-.3-.6-1-.9-1.8-.9H6a1.5 1.5 0 0 1-1.5-1.5z"/><path d="M12 5v13.5"/>'),
    mensagens: svg('<rect x="3.5" y="5.5" width="17" height="13" rx="2.4"/><path d="m4.5 7.5 7.5 5.6 7.5-5.6"/>'),
    participantes: svg('<circle cx="9" cy="8.6" r="3"/><path d="M3.6 19c.5-3.2 2.7-4.8 5.4-4.8s4.9 1.6 5.4 4.8"/><path d="M15.6 6.2a3 3 0 0 1 0 5.6M17.4 14.5c1.9.6 3.1 2.1 3.4 4.5"/>'),
    voltar: svg('<path d="M14.5 5.5 8 12l6.5 6.5"/>'),
    sair: svg('<path d="M10 4.6H6.6A1.6 1.6 0 0 0 5 6.2v11.6a1.6 1.6 0 0 0 1.6 1.6H10"/><path d="m14.2 8 4 4-4 4M18.2 12H9.6"/>')
  };
  // Itens fixos da barra.
  var PRINCIPAL = [
    { id: 'inicio', href: '/area-logada/', txt: 'Início', ic: ICONES.inicio },
    { id: 'avisos', href: '/area-logada/avisos/', txt: 'Avisos', ic: ICONES.avisos },
    { id: 'oracao', href: '/area-logada/oracao/', txt: 'Oração', ic: ICONES.oracao },
    { id: 'biblia', href: '/area-logada/biblia/', txt: 'Bíblia', ic: ICONES.biblia }
  ];
  // Itens do painel "Mais".
  var MAIS = [
    { id: 'membros', href: '/area-logada/membros/', txt: 'Membros', ic: ICONES.membros, vm: true },
    { id: 'solicitacoes', href: '/area-logada/solicitacoes/', txt: 'Solicitações', ic: ICONES.solicitacoes, ped: true },
    { id: 'ministerio', href: '/area-logada/ministerio/', txt: 'Meu ministério', ic: ICONES.ministerio, min: true },
    { id: 'trilhas', href: '/area-logada/trilhas/', txt: 'Trilhas de estudo', ic: ICONES.trilhas },
    { id: 'materiais', href: '/area-logada/materiais/', txt: 'Materiais', ic: ICONES.materiais },
    { id: 'mensagens', href: '/area-logada/mensagens/', txt: 'Mensagens', ic: ICONES.mensagens, msgs: true },
    { id: 'meusdados', href: '/area-logada/meus-dados/', txt: 'Meus dados', ic: ICONES.meusdados },
    { id: 'aniversariantes', href: '/area-logada/aniversariantes/', txt: 'Aniversariantes', ic: ICONES.aniversariantes },
    { id: 'sugestoes', href: '/area-logada/sugestoes/', txt: 'Sugestões', ic: ICONES.sugestoes },
    { id: 'cuidado', href: '/area-logada/como-voce-esta/', txt: 'Como você está', ic: ICONES.cuidado },
    { id: 'pix', href: '/area-logada/pix/', txt: 'Dízimos e ofertas', ic: ICONES.pix },
    { id: 'participantes', href: '/area-logada/participantes/', txt: 'Participantes', ic: ICONES.participantes, lider: true },
    { id: 'administracao', href: '/area-logada/administracao/', txt: 'Administração', ic: ICONES.administracao, admin: true }
  ];

  var AL = {
    MESES: MESES,
    token: function () { return ler('ieim_token'); },
    guardarToken: function (t) { guardar('ieim_token', t); },
    limparSessao: function () { guardar('ieim_token', null); guardar('ieim_admin', null); guardar('ieim_lider', null); guardar('ieim_ped', null); guardar('ieim_min', null); guardar('ieim_vm', null); guardar('ieim_msgs', null); },

    /* Mensagens não lidas: guardado no aparelho só para desenhar a bolinha na barra na hora. */
    guardarMsgs: function (n) {
      n = Number(n) || 0; guardar('ieim_msgs', n ? String(n) : null);
      var b = document.getElementById('al-mais-btn'); if (b) b.classList.toggle('com-aviso', n > 0);
      var m = document.getElementById('al-msgs-n'); if (m) { m.textContent = n > 99 ? '99+' : String(n); m.hidden = !n; }
    },

    /* Chama o Apps Script. Devolve a resposta ou lança { erro, mensagem }. */
    chamar: function (acao, dados) {
      var corpo = Object.assign({ acao: acao }, dados || {});
      if (corpo.token === undefined && AL.token()) corpo.token = AL.token();
      return fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(corpo), redirect: 'follow' })
        .then(function (r) { return r.json(); })
        .catch(function () { throw { erro: 'rede', mensagem: 'Sem conexão com o sistema agora. Confira a internet e tente de novo.' }; })
        .then(function (j) { if (!j || j.ok !== true) throw { erro: (j && j.erro) || 'interno', mensagem: (j && j.mensagem) || 'Não foi possível concluir agora. Tente de novo em instantes.' }; return j; });
    },

    /* Elemento com texto seguro (nunca innerHTML). */
    el: function (tag, attrs, filhos) {
      var e = document.createElement(tag);
      Object.keys(attrs || {}).forEach(function (k) {
        if (k === 'texto') e.textContent = attrs[k];
        else if (k === 'classe') e.className = attrs[k];
        else if (k.indexOf('on') === 0) e.addEventListener(k.slice(2), attrs[k]);
        else e.setAttribute(k, attrs[k]);
      });
      (filhos || []).forEach(function (f) { if (f) e.appendChild(typeof f === 'string' ? document.createTextNode(f) : f); });
      return e;
    },
    limpar: function (no) { while (no.firstChild) no.removeChild(no.firstChild); },

    mostrar: function (no, tipo, msg) { no.className = 'al-aviso ' + tipo; no.textContent = msg; no.hidden = false; },
    esconder: function (no) { no.hidden = true; no.textContent = ''; },
    /* Indicador de espera: ícone girando + texto + três pontinhos que aparecem um a um. */
    espera: function (texto) {
      var t = String(texto || 'Carregando').replace(/[.…\s]+$/, ''), e = document.createElement('span');
      e.className = 'al-esp'; e.setAttribute('role', 'status');
      e.innerHTML = '<svg class="al-giro" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3.5V8h-4.5"/></svg>';
      var x = document.createElement('span'); x.textContent = t; e.appendChild(x);
      var p = document.createElement('i'); p.className = 'al-pts'; p.setAttribute('aria-hidden', 'true'); p.innerHTML = '<b>.</b><b>.</b><b>.</b>'; e.appendChild(p);
      return e;
    },
    carregando: function (no, texto) { while (no.firstChild) no.removeChild(no.firstChild); no.appendChild(AL.espera(texto || 'Carregando')); },
    ocupado: function (btn, sim, textoOcupado) {
      if (sim) { btn.dataset.txt = btn.textContent; AL.carregando(btn, textoOcupado || 'Aguarde'); btn.disabled = true; }
      else { btn.textContent = btn.dataset.txt || btn.textContent; btn.disabled = false; }
    },

    /* Instalar o app: botão do navegador (computador e Android) ou passo a passo (iPhone e iPad). */
    instalar: function (btn) {
      var ev = null, ua = navigator.userAgent || '';
      var ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      var safari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|Chrome|Android/.test(ua);
      var mac = /Macintosh/.test(ua) && !ios, android = /Android/.test(ua), firefox = /Firefox|FxiOS/.test(ua);
      function jaInstalado() { return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; }
      if (jaInstalado()) { btn.hidden = true; return; }
      btn.hidden = false;
      window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); ev = e; });
      window.addEventListener('appinstalled', function () { ev = null; btn.hidden = true; fechar(); });
      var cx = null;
      function fechar() { if (cx) { cx.remove(); cx = null; document.removeEventListener('keydown', tecla); btn.focus(); } }
      function tecla(e) { if (e.key === 'Escape') fechar(); }
      function passos(lista) { var ol = AL.el('ol', { classe: 'al-inst-lista' }); lista.forEach(function (t) { ol.appendChild(AL.el('li', { texto: t })); }); return ol; }
      function abrir() {
        fechar();
        var corpo = AL.el('div', { classe: 'al-inst-corpo' }), titulo = 'Instalar o App IEIM';
        if (ev) {
          corpo.appendChild(AL.el('p', { texto: 'Instale o app para abri-lo direto, em janela própria, sem procurar o site. Ele fica com um ícone ' + (android ? 'na tela inicial.' : 'na área de trabalho.') }));
          var go = AL.el('button', { classe: 'al-botao', texto: 'Instalar agora' }); go.type = 'button';
          go.addEventListener('click', function () { var e = ev; ev = null; go.disabled = true; e.prompt(); e.userChoice.then(function (r) { if (r.outcome === 'accepted') { btn.hidden = true; } fechar(); }).catch(fechar); });
          corpo.appendChild(go);
        } else if (ios) {
          corpo.appendChild(AL.el('p', { texto: 'No iPhone e no iPad a instalação é feita pelo Safari, em 3 passos:' }));
          corpo.appendChild(passos(['Toque no botão Compartilhar (o quadrado com uma seta para cima), na barra do Safari.', 'Role a lista e toque em "Adicionar à Tela de Início".', 'Confirme o nome "App IEIM" e toque em "Adicionar".']));
          if (!safari) corpo.appendChild(AL.el('p', { classe: 'al-inst-nota', texto: 'Se o botão Compartilhar não mostrar essa opção, abra este endereço no Safari e repita os passos.' }));
          corpo.appendChild(AL.el('p', { classe: 'al-inst-nota', texto: 'Depois é só abrir pelo ícone novo na tela inicial. Na primeira vez, pode pedir o e-mail e a senha de novo.' }));
        } else if (mac && safari) {
          corpo.appendChild(passos(['No menu do Safari, clique em Arquivo.', 'Clique em "Adicionar ao Dock".', 'Confirme o nome "App IEIM".']));
        } else if (firefox) {
          corpo.appendChild(AL.el('p', { texto: 'O Firefox não instala aplicativos pelo computador. Para instalar, abra esta página no Chrome ou no Edge (no Android, o Firefox oferece "Instalar" no menu de três pontos).' }));
        } else {
          corpo.appendChild(AL.el('p', { texto: 'Se o seu navegador permitir, a instalação fica no menu:' }));
          corpo.appendChild(passos(android ? ['Toque nos três pontinhos do navegador.', 'Toque em "Instalar app" ou "Adicionar à tela inicial".', 'Confirme.'] : ['Clique nos três pontinhos do navegador (canto superior direito), ou no ícone de instalação na barra de endereço.', 'Clique em "Instalar App IEIM" (no Chrome pode estar em "Transmitir, salvar e compartilhar").', 'Confirme.']));
        }
        var x = AL.el('button', { classe: 'al-inst-x', texto: '×' }); x.type = 'button'; x.setAttribute('aria-label', 'Fechar');
        x.addEventListener('click', fechar);
        var cart = AL.el('div', { classe: 'al-inst' }, [x, AL.el('h2', { texto: titulo }), corpo]);
        cart.setAttribute('role', 'dialog'); cart.setAttribute('aria-modal', 'true'); cart.setAttribute('aria-label', titulo);
        cx = AL.el('div', { classe: 'al-inst-fundo' }, [cart]);
        cx.addEventListener('click', function (e) { if (e.target === cx) fechar(); });
        document.body.appendChild(cx); document.addEventListener('keydown', tecla); x.focus();
      }
      btn.addEventListener('click', abrir);
    },

    janela: function (titulo, corpo) {
      var cx;
      function fechar() { document.removeEventListener('keydown', tecla); if (cx && cx.parentNode) cx.parentNode.removeChild(cx); }
      function tecla(e) { if (e.key === 'Escape') fechar(); }
      var x = AL.el('button', { classe: 'al-inst-x', texto: '×' }); x.type = 'button'; x.setAttribute('aria-label', 'Fechar');
      x.addEventListener('click', fechar);
      var cart = AL.el('div', { classe: 'al-inst' }, [x, AL.el('h2', { texto: titulo }), corpo]);
      cart.setAttribute('role', 'dialog'); cart.setAttribute('aria-modal', 'true'); cart.setAttribute('aria-label', titulo);
      cx = AL.el('div', { classe: 'al-inst-fundo' }, [cart]);
      cx.addEventListener('click', function (e) { if (e.target === cx) fechar(); });
      document.body.appendChild(cx); document.addEventListener('keydown', tecla); x.focus();
      return fechar;
    },

    primeiroNome: function (n) { return String(n || '').trim().split(' ')[0]; },
    dataCurta: function (dia, mes) { return dia + ' de ' + MESES[mes - 1]; },

    mascaraFone: function (input) {
      input.addEventListener('input', function () {
        var d = input.value.replace(/\D/g, '').slice(0, 11), s = d;
        if (d.length > 6) s = '(' + d.slice(0, 2) + ') ' + d.slice(2, d.length > 10 ? 7 : 6) + '-' + d.slice(d.length > 10 ? 7 : 6);
        else if (d.length > 2) s = '(' + d.slice(0, 2) + ') ' + d.slice(2);
        else if (d.length) s = '(' + d;
        input.value = s;
      });
    },

    verSenha: function (input, botao) {
      botao.addEventListener('click', function () {
        var ver = input.type === 'password';
        input.type = ver ? 'text' : 'password';
        botao.textContent = ver ? 'Ocultar' : 'Mostrar';
        botao.setAttribute('aria-pressed', ver ? 'true' : 'false');
      });
    },

    /* Para onde o usuário deve ir conforme o estado do cadastro. */
    destino: function (u) { return u.status === 'pendente' ? '/area-logada/aguardando/' : '/area-logada/'; },

    /* Páginas internas: confere a sessão e devolve o usuário. */
    exigirSessao: function (opcoes) {
      opcoes = opcoes || {};
      if (!AL.token()) { location.replace('/area-logada/entrar/'); return new Promise(function () {}); }
      return AL.chamar('eu', opcoes.inicio ? { inicio: true } : {}).then(function (r) {
        var u = r.usuario;
        AL.dadosInicio = r.inicio || null;
        if (AL.dadosInicio && AL.dadosInicio.mensagens !== undefined) AL.guardarMsgs(AL.dadosInicio.mensagens);
        if (u.status === 'pendente' && !opcoes.aceitaPendente) { location.replace('/area-logada/aguardando/'); return new Promise(function () {}); }
        return u;
      }).catch(function (e) {
        if (e && e.erro === 'sessao') { AL.limparSessao(); location.replace('/area-logada/entrar/'); return new Promise(function () {}); }
        throw e;
      });
    },

    sair: function () {
      return AL.chamar('sair').catch(function () {}).then(function () { AL.limparSessao(); location.replace('/area-logada/entrar/'); });
    },

    /* Menu do aplicativo: barra embaixo no celular, lateral em tela grande. 'Mais' abre um painel com o restante.
       atual: 'inicio' | 'avisos' | 'oracao' | 'aniversariantes' | 'cuidado' | 'pix' | 'administracao' */
    desenharBarra: function (no, admin, atual, lider) {
      AL.limparMais();
      AL.limpar(no);
      PRINCIPAL.forEach(function (i) {
        if (i.pronto === false) return;
        var a = AL.el('a', { href: i.href, classe: 'al-tab' });
        a.innerHTML = i.ic + '<span></span>'; a.lastChild.textContent = i.txt;
        if (i.id === atual) a.setAttribute('aria-current', 'page');
        no.appendChild(a);
      });
      var dentroDeMais = MAIS.some(function (i) { return i.id === atual; });
      var mais = AL.el('button', { type: 'button', classe: 'al-tab', id: 'al-mais-btn', 'aria-haspopup': 'true', 'aria-expanded': 'false', 'aria-controls': 'al-mais' });
      mais.innerHTML = ICONES.mais + '<span>Mais</span>';
      if (dentroDeMais) mais.setAttribute('aria-current', 'page');
      var naoLidas = Number(ler('ieim_msgs')) || 0;
      if (naoLidas > 0) mais.classList.add('com-aviso');
      no.appendChild(mais);

      var veu = AL.el('div', { classe: 'al-mais-veu', id: 'al-mais-veu', hidden: '' });
      var folha = AL.el('div', { classe: 'al-mais', id: 'al-mais', role: 'menu', 'aria-label': 'Mais opções', hidden: '' });
      var item = function (tag, attrs, ic, txt) {
        var e = AL.el(tag, attrs); e.setAttribute('role', 'menuitem');
        e.innerHTML = ic + '<span></span>'; e.lastChild.textContent = txt; return e;
      };
      MAIS.forEach(function (i) {
        if (i.admin && !admin) return;
        if (i.lider && !lider) return;
        if (i.ped && ler('ieim_ped') !== '1') return;
        if (i.vm && ler('ieim_vm') !== '1') return;
        if (i.min && ler('ieim_min') !== '1') return;
        var a = item('a', { href: i.href }, i.ic, i.txt);
        if (i.msgs) { var pil = AL.el('b', { classe: 'al-pilula', id: 'al-msgs-n', texto: naoLidas > 99 ? '99+' : String(naoLidas) }); pil.hidden = !naoLidas; a.appendChild(pil); }
        if (i.id === atual) a.setAttribute('aria-current', 'page');
        folha.appendChild(a);
      });
      folha.appendChild(AL.el('div', { classe: 'sep', role: 'separator' }));
      folha.appendChild(item('a', { href: '/' }, ICONES.voltar, 'Voltar ao site'));
      folha.appendChild(item('button', { type: 'button', onclick: AL.sair }, ICONES.sair, 'Sair'));
      document.body.appendChild(veu); document.body.appendChild(folha);

      var fechar = function (volta) {
        folha.hidden = true; veu.hidden = true; mais.setAttribute('aria-expanded', 'false');
        document.removeEventListener('keydown', tecla);
        if (volta) mais.focus();
      };
      var tecla = function (ev) { if (ev.key === 'Escape') fechar(true); };
      mais.addEventListener('click', function () {
        if (!folha.hidden) { fechar(false); return; }
        folha.hidden = false; veu.hidden = false; mais.setAttribute('aria-expanded', 'true');
        document.addEventListener('keydown', tecla);
        var primeiro = folha.querySelector('a,button'); if (primeiro) primeiro.focus();
      });
      veu.addEventListener('click', function () { fechar(false); });
      no.dataset.admin = admin ? '1' : '0'; no.dataset.lider = lider ? '1' : '0'; no.dataset.ped = ler('ieim_ped') === '1' ? '1' : '0'; no.dataset.min = ler('ieim_min') === '1' ? '1' : '0'; no.dataset.vm = ler('ieim_vm') === '1' ? '1' : '0';
    },

    limparMais: function () {
      ['al-mais', 'al-mais-veu'].forEach(function (id) { var e = document.getElementById(id); if (e) e.remove(); });
    },

    /* Resposta do servidor: só redesenha se o item Administração mudou em relação ao que já está na tela. */
    barra: function (no, u, atual) {
      var admin = !!(u.admin && (u.admin.aprovar || u.admin.validar || u.admin.gerir));
      var lider = !!u.lider;
      var ped = !!(u.pedir || u.verPedidos), min = !!(u.perfis && u.perfis.some(function (p) { return p.perfil === 'lider'; }));
      guardar('ieim_admin', admin ? '1' : null); guardar('ieim_lider', lider ? '1' : null); guardar('ieim_ped', ped ? '1' : null); guardar('ieim_min', min ? '1' : null); guardar('ieim_vm', u.verMembros ? '1' : null);
      if (no.dataset.admin !== (admin ? '1' : '0') || no.dataset.lider !== (lider ? '1' : '0') || no.dataset.ped !== (ped ? '1' : '0') || no.dataset.min !== (min ? '1' : '0') || no.dataset.vm !== (u.verMembros ? '1' : '0') || !no.firstChild) AL.desenharBarra(no, admin, atual, lider);
    },

    /* Barra na hora, sem esperar o servidor. O atalho de Administração vem da última visita; o servidor continua conferindo cada ação. */
    barraRapida: function () {
      var no = document.getElementById('barra');
      if (!no || !AL.token()) return;
      var c = location.pathname.replace(/\/+$/, '').split('/').pop();
      var atual = { 'area-logada': 'inicio', avisos: 'avisos', aniversariantes: 'aniversariantes', oracao: 'oracao', biblia: 'biblia', 'como-voce-esta': 'cuidado', pix: 'pix', sugestoes: 'sugestoes', materiais: 'materiais', trilhas: 'trilhas', membros: 'membros', solicitacoes: 'solicitacoes', ministerio: 'ministerio', administracao: 'administracao', mensagens: 'mensagens', participantes: 'participantes', 'meus-dados': 'meusdados' }[c] || '';
      AL.desenharBarra(no, ler('ieim_admin') === '1', atual, ler('ieim_lider') === '1');
    },

    /* Quem é pastor, da diretoria ou líder também é membro: acrescenta o "Membro" na exibição. */
    comMembro: function (perfis) {
      perfis = perfis || [];
      var tem = function (n) { return perfis.some(function (p) { return p.perfil === n; }); };
      if (tem('membro') || !(tem('pastor(a)') || tem('diretoria') || tem('lider'))) return perfis;
      return perfis.concat([{ perfil: 'membro', cargo: '' }]);
    },

    rotuloPerfil: function (p) {
      var nomes = { master: 'Administrador', 'pastor(a)': 'Pastor(a)', diretoria: 'Diretoria', lider: 'Líder', membro: 'Membro', visitante: 'Visitante' };
      var base = nomes[p.perfil] || p.perfil;
      return p.cargo ? base + ' · ' + p.cargo : base;
    },

    /* Mensagem de parabéns, uma vez por dia, só no aniversário da própria pessoa. */
    parabens: function (u) {
      if (!u.aniversario) return;
      var hoje = new Date(), chave = 'ieim_parabens_' + u.id, dia = hoje.getFullYear() + '-' + (hoje.getMonth() + 1) + '-' + hoje.getDate();
      if (ler(chave) === dia) return;
      var inicio = new Date(hoje.getFullYear(), 0, 0), nDia = Math.floor((hoje - inicio) / 86400000);
      var v = VERSICULOS[nDia % VERSICULOS.length];
      var fechar = function () { guardar(chave, dia); veu.remove(); document.removeEventListener('keydown', esc); };
      var esc = function (ev) { if (ev.key === 'Escape') fechar(); };
      var btn = AL.el('button', { type: 'button', classe: 'al-botao', texto: 'Amém, obrigado', onclick: fechar });
      var veu = AL.el('div', { classe: 'al-veu', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'al-parab-t' }, [
        AL.el('div', { classe: 'al-parabens' }, [
          AL.el('span', { classe: 'sobre', texto: 'Hoje é o seu dia', style: 'color:#5f5f5f' }),
          AL.el('h2', { id: 'al-parab-t', texto: 'Feliz aniversário, ' + AL.primeiroNome(u.nome) + '!' }),
          AL.el('p', { classe: 'bencao', texto: 'Que Deus abençoe a sua vida hoje e sempre.' }),
          AL.el('blockquote', {}, [v.t, AL.el('cite', { texto: v.r })]),
          btn
        ])
      ]);
      document.body.appendChild(veu);
      document.addEventListener('keydown', esc);
      btn.focus();
    }
  };

  window.AL = AL;
  // Sem sessão (entrar, cadastro, esqueci a senha): acorda o servidor enquanto a pessoa digita.
  if (!AL.token()) setTimeout(function () { AL.chamar('ping').catch(function () {}); }, 50);
  AL.barraRapida();

  /* Teclado do celular aberto: a barra de baixo se esconde (volta quando o teclado fecha). */
  (function () {
    var raiz = document.documentElement, t = null;
    function digita(e) {
      if (!e || e.nodeType !== 1) return false;
      if (e.isContentEditable || e.tagName === 'TEXTAREA') return true;
      if (e.tagName !== 'INPUT') return false;
      return !/^(checkbox|radio|button|submit|reset|range|file|color|image|hidden)$/i.test(e.type || 'text');
    }
    document.addEventListener('focusin', function (e) { if (digita(e.target)) { clearTimeout(t); raiz.classList.add('al-teclado'); } });
    document.addEventListener('focusout', function () {
      clearTimeout(t);
      t = setTimeout(function () { if (!digita(document.activeElement)) raiz.classList.remove('al-teclado'); }, 120);
    });
  })();
})();
