// Topo e rodapé iguais em todas as páginas
(function () {
  var C = window.CONFIG || {};
  var paginas = [
    ["index.html", "Início"], ["bairros.html", "Bairros"], ["colegios.html", "Colégios"],
    ["cursos.html", "Idiomas e atividades"], ["academias.html", "Academias"],
    ["clubes.html", "Clubes"], ["restaurantes.html", "Restaurantes e cafés"]
  ];
  var atual = location.pathname.split("/").pop() || "index.html";
  var topo = document.createElement("header");
  topo.className = "topo";
  topo.innerHTML = '<div class="dentro"><a class="marca" href="index.html">' + esc(C.marca || "") + '</a><nav class="menu">' +
    paginas.map(function (p) { return '<a href="' + p[0] + '"' + (p[0] === atual ? ' class="ativo"' : "") + ">" + p[1] + "</a>"; }).join("") +
    '</nav><a class="botao cta" href="formulario.html">Formulário<span class="so-grande"> da família</span></a>' +
    '<button class="hamburguer" type="button" aria-label="Abrir menu" aria-expanded="false"><span></span><span></span><span></span></button></div>';
  document.body.insertBefore(topo, document.body.firstChild);
  var hb = topo.querySelector(".hamburguer");
  hb.onclick = function () {
    var aberto = topo.classList.toggle("aberto");
    hb.setAttribute("aria-expanded", aberto);
    hb.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  };
  var rod = document.createElement("footer");
  rod.className = "rodape";
  rod.innerHTML = esc(C.marca || "") + " · consultoria de mudança de vida para famílias no Paraguai<br>" +
    'Mapas © colaboradores do <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · fotos do Wikimedia Commons (créditos em cada foto) · ' +
    'preços conferidos nas fontes indicadas — confirme sempre antes de contratar.';
  document.body.appendChild(rod);
  document.querySelectorAll("[data-marca]").forEach(function (el) { el.textContent = C.marca || ""; });
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  window.esc = esc;
})();
