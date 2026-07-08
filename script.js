document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Revelar elementos ao rolar a página ---------- */
  var alvos = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && alvos.length) {
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('ativo');
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12 });
    alvos.forEach(function (el) { observador.observe(el); });
  } else {
    alvos.forEach(function (el) { el.classList.add('ativo'); });
  }

  /* ---------- Acordeão de deduções (página de equações) ---------- */
  document.querySelectorAll('.deducao-cabecalho').forEach(function (botao) {
    botao.addEventListener('click', function () {
      var cartao = botao.closest('.deducao');
      var corpo = cartao.querySelector('.deducao-corpo');
      var jaAberta = cartao.classList.contains('aberta');

      if (jaAberta) {
        cartao.classList.remove('aberta');
        corpo.style.maxHeight = null;
      } else {
        cartao.classList.add('aberta');
        corpo.style.maxHeight = corpo.scrollHeight + 'px';
        if (window.MathJax && window.MathJax.typesetPromise) {
          window.MathJax.typesetPromise([corpo]).then(function () {
            corpo.style.maxHeight = corpo.scrollHeight + 'px';
          });
        }
      }
    });
  });

  /* ---------- Formulário de contato ---------- */
  var form = document.getElementById('form-contato');
  var msg = document.getElementById('form-msg');
  if (!form) return;

  form.addEventListener('submit', function (evento) {
    evento.preventDefault();
    var dados = new FormData(form);
    fetch(form.action, {
      method: 'POST',
      body: dados,
      headers: { 'Accept': 'application/json' }
    }).then(function (resposta) {
      if (resposta.ok) {
        form.reset();
        if (msg) msg.classList.add('mostrar');
      }
    }).catch(function () {
      if (msg) {
        msg.textContent = 'Não foi possível enviar agora. Tente novamente em instantes.';
        msg.classList.add('mostrar');
      }
    });
  });
});
