/* Contador regressivo da Black Friday: termina em 30/11/2026 às 23h59 (horário de Brasília) */
(function () {
  var FIM = new Date('2026-11-30T23:59:59-03:00').getTime();
  var raiz = document.querySelector('[data-contador-black]');
  if (!raiz) return;
  var campos = {
    h: raiz.querySelector('[data-contador="h"]'),
    m: raiz.querySelector('[data-contador="m"]'),
    s: raiz.querySelector('[data-contador="s"]')
  };
  var aviso = raiz.querySelector('.contador-black__aviso');
  var dois = function (n) { return (n < 10 ? '0' : '') + n; };
  var timer;

  function atualizar() {
    var resta = Math.max(0, Math.floor((FIM - Date.now()) / 1000));
    if (resta <= 0) {
      raiz.classList.add('contador-black--encerrado');
      if (aviso) aviso.textContent = 'Oferta encerrada';
      clearInterval(timer);
      return;
    }
    campos.h.textContent = dois(Math.floor(resta / 3600));
    campos.m.textContent = dois(Math.floor((resta % 3600) / 60));
    campos.s.textContent = dois(resta % 60);
  }

  atualizar();
  timer = setInterval(atualizar, 1000);
})();
