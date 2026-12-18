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

  var AL = {
    MESES: MESES,
    token: function () { return ler('ieim_token'); },
    guardarToken: function (t) { guardar('ieim_token', t); },
    limparSessao: function () { guardar('ieim_token', null); guardar('ieim_admin', null); },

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
    ocupado: function (btn, sim, textoOcupado) {
      if (sim) { btn.dataset.txt = btn.textContent; btn.textContent = textoOcupado || 'Aguarde...'; btn.disabled = true; }
      else { btn.textContent = btn.dataset.txt || btn.textContent; btn.disabled = false; }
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
      return AL.chamar('eu').then(function (r) {
        var u = r.usuario;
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

    /* Barra de navegação interna. atual: 'inicio' | 'aniversariantes' | 'oracao' | 'cuidado' | 'pix' | 'administracao' */
    desenharBarra: function (no, admin, atual) {
      AL.limpar(no);
      var link = function (id, href, txt) {
        var a = AL.el('a', { href: href, texto: txt });
        if (id === atual) a.setAttribute('aria-current', 'page');
        no.appendChild(a);
      };
      link('inicio', '/area-logada/', 'Início');
      link('aniversariantes', '/area-logada/aniversariantes/', 'Aniversariantes');
      link('oracao', '/area-logada/oracao/', 'Oração');
      link('cuidado', '/area-logada/como-voce-esta/', 'Como você está');
      link('pix', '/area-logada/pix/', 'Contribuir');
      if (admin) link('administracao', '/area-logada/administracao/', 'Administração');
      no.appendChild(AL.el('button', { type: 'button', classe: 'sai', texto: 'Sair', onclick: AL.sair }));
      no.dataset.admin = admin ? '1' : '0';
    },

    /* Resposta do servidor: só redesenha se o item Administração mudou em relação ao que já está na tela. */
    barra: function (no, u, atual) {
      var admin = !!(u.admin && (u.admin.aprovar || u.admin.validar));
      guardar('ieim_admin', admin ? '1' : null);
      if (no.dataset.admin !== (admin ? '1' : '0') || !no.firstChild) AL.desenharBarra(no, admin, atual);
    },

    /* Barra na hora, sem esperar o servidor. O atalho de Administração vem da última visita; o servidor continua conferindo cada ação. */
    barraRapida: function () {
      var no = document.getElementById('barra');
      if (!no || !AL.token()) return;
      var c = location.pathname.replace(/\/+$/, '').split('/').pop();
      var atual = { 'area-logada': 'inicio', aniversariantes: 'aniversariantes', oracao: 'oracao', 'como-voce-esta': 'cuidado', pix: 'pix', administracao: 'administracao' }[c] || '';
      AL.desenharBarra(no, ler('ieim_admin') === '1', atual);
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
  AL.barraRapida();
})();
