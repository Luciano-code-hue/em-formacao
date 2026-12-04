(() => {
  'use strict';

  // Guarda a última campanha que veio na URL (mesma chave das páginas da Black)
  // e repassa as UTMs para os checkouts da Hotmart.
  const chaves = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  const armazenamento = 'fds_utms';
  const params = new URLSearchParams(window.location.search);
  let utms = {};
  chaves.forEach((k) => {
    const v = params.get(k);
    if (v) utms[k] = v;
  });

  try {
    if (Object.keys(utms).length) {
      window.localStorage.setItem(armazenamento, JSON.stringify(utms));
    } else {
      const salvo = JSON.parse(window.localStorage.getItem(armazenamento) || '{}');
      if (salvo && typeof salvo === 'object' && !Array.isArray(salvo)) {
        chaves.forEach((k) => {
          if (typeof salvo[k] === 'string' && salvo[k]) utms[k] = salvo[k];
        });
      }
    }
  } catch {
    // A compra continua funcionando se o armazenamento estiver indisponível.
  }

  const dominios = ['pay.hotmart.com'];

  function checkoutUrl(valor) {
    try {
      const url = new URL(valor);
      if (url.protocol !== 'https:' || !dominios.includes(url.hostname)) return valor;
      if (!Object.keys(utms).length) return valor;
      chaves.forEach((k) => {
        if (utms[k]) url.searchParams.set(k, utms[k]);
      });
      return url.href;
    } catch {
      return valor;
    }
  }

  function aplicar() {
    document.querySelectorAll('a[data-checkout]').forEach((a) => {
      a.href = checkoutUrl(a.getAttribute('href'));
      a.addEventListener('click', () => {
        // Evento para o GTM: permite disparar InitiateCheckout (Meta) e conversão (Google Ads).
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'reab_checkout',
          plano: a.dataset.plano || '',
          aluno_fs: a.dataset.alunoFs === 'sim',
        });
      });
    });
    document.querySelectorAll('a[data-whats]').forEach((a) => {
      a.addEventListener('click', () => {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'reab_whatsapp' });
      });
    });
  }

  // Eventos de página para Meta e GA4. O GTM da FS já carrega o Pixel e o GA4 (PageView);
  // aqui só entram os eventos desta página, sem reinstalar as tags.
  const produto = { id: '8786292', nome: 'Reabilitação Pulmonar', valor: 2570 };
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  function quandoTiverFbq(fn, tentativas) {
    if (typeof window.fbq === 'function') return fn();
    if ((tentativas || 0) > 40) return;
    setTimeout(() => quandoTiverFbq(fn, (tentativas || 0) + 1), 250);
  }
  gtag('event', 'view_item', { currency: 'BRL', value: produto.valor, items: [{ item_id: produto.id, item_name: produto.nome, price: produto.valor }] });
  quandoTiverFbq(() => window.fbq('track', 'ViewContent', { content_name: produto.nome, content_ids: [produto.id], content_type: 'product', value: produto.valor, currency: 'BRL' }));
  document.addEventListener('click', (ev) => {
    const a = ev.target.closest && ev.target.closest('a[data-checkout]');
    if (!a) return;
    const valor = Number(a.dataset.valor || produto.valor);
    // O checkout da Hotmart já dispara InitiateCheckout/begin_checkout pelo pixel do produto;
    // aqui fica um evento próprio do clique, para medir o botão sem contar em dobro.
    gtag('event', 'clique_checkout', { currency: 'BRL', value: valor, plano: a.dataset.plano || '' });
    if (typeof window.fbq === 'function') window.fbq('trackCustom', 'CliqueCheckout', { value: valor, currency: 'BRL', plano: a.dataset.plano || '' });
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', aplicar);
  else aplicar();

  window.FS_ATTRIBUTION = Object.freeze({ checkoutUrl });
})();
