// Desenha as páginas do guia (bairros, colégios, cursos, academias, clubes, restaurantes)
(function () {
  var G = window.GUIA, secao = document.body.dataset.secao, alvo = document.getElementById("lista");
  var PRINCIPAIS = G.bairros.filter(function (b) { return b.principal; });

  function km(a, b) {   // distância em linha reta (km)
    var R = 6371, r = Math.PI / 180, dLa = (b.lat - a.lat) * r, dLo = (b.lon - a.lon) * r;
    var h = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function fkm(d) { return d < 10 ? d.toFixed(1).replace(".", ",") + " km" : Math.round(d) + " km"; }
  function temLugar(x) { return x.lat != null && x.lon != null; }

  // ---- mapa ----
  var mapa = null, marcas = {};
  function criarMapa(itens) {
    var el = document.getElementById("mapa");
    if (!el || !window.L) return;
    if (location.protocol === "file:") {   // o OpenStreetMap bloqueia o mapa quando a página é aberta direto do arquivo
      el.innerHTML = '<div class="vazio" style="height:100%;display:grid;place-items:center;text-align:center">' +
        "O mapa só aparece quando o site é aberto por um endereço de internet (http).<br>No Mac, use o endereço http://localhost:8765 ou o link publicado.</div>";
      return;
    }
    mapa = L.map(el, { scrollWheelZoom: false }).setView([-25.29, -57.585], 13);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: "© OpenStreetMap" }).addTo(mapa);
    var pts = [];
    itens.forEach(function (x, i) {
      if (!temLugar(x)) return;
      var m = L.circleMarker([x.lat, x.lon], { radius: 8, color: "#fff", weight: 2, fillColor: secao === "bairros" ? "#c4553b" : "#1f5f4a", fillOpacity: .95 })
        .addTo(mapa).bindTooltip(x.nome);
      m.on("click", function () { var c = document.getElementById("item-" + i); if (c) { c.scrollIntoView({ behavior: "smooth", block: "center" }); c.style.outline = "3px solid #f2c14e"; setTimeout(function () { c.style.outline = ""; }, 1600); } });
      marcas[i] = m; pts.push([x.lat, x.lon]);
    });
    if (secao !== "bairros") PRINCIPAIS.forEach(function (b) {
      L.marker([b.lat, b.lon], { icon: L.divIcon({ className: "", html: '<div style="font:600 11px system-ui;color:#c4553b;white-space:nowrap;text-shadow:0 0 3px #fff,0 0 3px #fff">◆ ' + b.nome + "</div>" }) }).addTo(mapa);
    });
    if (pts.length > 1) mapa.fitBounds(pts, { padding: [30, 30], maxZoom: 14 });
  }

  // ---- blocos de cartão ----
  function etiquetas(t) { return t && t.length ? '<div class="etiquetas">' + t.map(function (x) { return '<span class="etiqueta">' + esc(x) + "</span>"; }).join("") + "</div>" : ""; }
  function preco(p) {
    if (!p) return '<div class="preco"><span class="confirmar">Preço: a confirmar</span></div>';
    var h = '<div class="preco">';
    h += p.texto === "a confirmar" ? '<span class="confirmar">Preço: a confirmar</span>' : "<b>" + esc(p.texto) + "</b>";
    if (p.matricula) h += "<br>" + (p.matricula === "a confirmar" ? '<span class="confirmar">Matrícula: a confirmar</span>' : esc(p.matricula));
    if (p.ref) h += '<br><span class="mudo">Referência antiga — ' + esc(p.ref) + "</span>";
    if (p.antigo) h += '<br><span class="mudo">Valores de 2023: hoje devem estar mais altos.</span>';
    if (p.fonte) h += '<span class="fonte">Fonte: <a href="' + p.fonte.url + '" target="_blank" rel="noopener">' + esc(p.fonte.nome) + "</a></span>";
    return h + "</div>";
  }
  function distancias(x, base) {
    if (!temLugar(x)) return '<div class="dist">Endereço exato a confirmar</div>';
    var lista = PRINCIPAIS.map(function (b) { return { b: b, d: km(x, b) }; });
    if (base) lista = lista.filter(function (o) { return o.b.id === base; }).concat(lista.filter(function (o) { return o.b.id !== base; }).sort(function (a, b) { return a.d - b.d; }).slice(0, 2));
    else lista.sort(function (a, b) { return a.d - b.d; }), lista = lista.slice(0, 3);
    return '<div class="dist">Distância em linha reta: ' + lista.map(function (o) { return o.b.nome + " <b>" + fkm(o.d) + "</b>"; }).join(" · ") + (x.aprox ? " (localização aproximada)" : "") + "</div>";
  }
  function site(x) { return x.site ? '<a class="pequeno" href="' + x.site + '" target="_blank" rel="noopener">Site oficial →</a>' : ""; }
  function linkMapa(x) { return temLugar(x) ? '<a class="pequeno" href="https://www.openstreetmap.org/?mlat=' + x.lat + "&mlon=" + x.lon + '#map=17/' + x.lat + "/" + x.lon + '" target="_blank" rel="noopener">Ver no mapa →</a>' : ""; }

  // ---- filtros simples por categoria/etiqueta ----
  var filtro = "", base = "";
  function barraFiltros(itens, campo) {
    var cats = [];
    itens.forEach(function (x) { (campo === "cat" ? [x.cat] : x.tags || []).forEach(function (c) { if (c && cats.indexOf(c) < 0) cats.push(c); }); });
    var h = '<div class="filtros"><button class="on" data-f="">Todos</button>' + cats.map(function (c) { return '<button data-f="' + esc(c) + '">' + esc(c) + "</button>"; }).join("");
    if (secao !== "bairros") h += '<select id="base" aria-label="Medir distância a partir de"><option value="">Distância: bairros mais perto</option>' +
      PRINCIPAIS.map(function (b) { return '<option value="' + b.id + '">Distância a partir de ' + esc(b.nome) + "</option>"; }).join("") + "</select>";
    return h + "</div>";
  }
  function ligarFiltros(desenhar) {
    document.querySelectorAll(".filtros button").forEach(function (b) {
      b.onclick = function () { document.querySelectorAll(".filtros button").forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); filtro = b.dataset.f; desenhar(); };
    });
    var s = document.getElementById("base");
    if (s) s.onchange = function () { base = s.value; desenhar(); };
  }
  function passa(x, campo) { return !filtro || (campo === "cat" ? x.cat === filtro : (x.tags || []).indexOf(filtro) >= 0); }
  function ordenar(itens) {
    if (!base) return itens.map(function (x, i) { return [x, i]; });
    var b = G.bairros.filter(function (z) { return z.id === base; })[0];
    return itens.map(function (x, i) { return [x, i]; }).sort(function (p, q) { return (temLugar(p[0]) ? km(p[0], b) : 1e9) - (temLugar(q[0]) ? km(q[0], b) : 1e9); });
  }

  // ---- seções ----
  function pertoDe(b, lista, raio) { return lista.filter(function (x) { return temLugar(x) && km(b, x) <= raio; }).length; }

  var desenhos = {
    bairros: function () {
      var itens = G.bairros, h = "";
      var grupos = [["Asunción", itens.filter(function (b) { return !b.grande; })], ["Grande Asunción e arredores", itens.filter(function (b) { return b.grande; })]];
      grupos.forEach(function (g) {
        var vis = g[1].filter(function (x) { return passa(x); });
        if (!vis.length) return;
        h += '<h2 class="secao-tit">' + g[0] + '</h2><div class="grade">';
        vis.forEach(function (b) {
          var i = itens.indexOf(b);
          var perto = [["colégios", G.colegios], ["academias", G.academias], ["restaurantes e cafés", G.restaurantes], ["clubes", G.clubes], ["cursos e atividades", G.cursos]]
            .map(function (p) { return "<b>" + pertoDe(b, p[1], 1.5) + "</b> " + p[0]; }).join(" · ");
          h += '<article class="cartao item" id="item-' + i + '">' +
            (b.foto ? '<img class="foto" src="' + b.foto + '" alt="' + esc(b.nome) + '" loading="lazy"><div class="credito">Foto: ' + esc(b.credito) + " · Wikimedia Commons</div>" : '<div class="semfoto">foto em breve</div>') +
            "<h3>" + esc(b.nome) + "</h3>" + etiquetas(b.tags) + "<p>" + esc(b.texto) + "</p>" +
            '<div class="perto">No nosso guia, a até 1,5 km: ' + perto + "</div>" +
            '<div class="preco"><span class="confirmar">Aluguel médio: a confirmar</span></div>' + linkMapa(b) + "</article>";
        });
        h += "</div>";
      });
      alvo.innerHTML = h;
    },
    lista: function (itens, campo, comPreco) {
      return function () {
        var vis = ordenar(itens).filter(function (p) { return passa(p[0], campo); });
        var h = '<div class="grade">' + vis.map(function (p) {
          var x = p[0], i = p[1];
          return '<article class="cartao item" id="item-' + i + '"><h3>' + esc(x.nome) + "</h3>" +
            etiquetas(campo === "cat" ? [x.cat] : x.tags) + (x.texto ? "<p>" + esc(x.texto) + "</p>" : "") +
            (comPreco ? preco(x.preco) : "") + distancias(x, base) + '<div class="etiquetas">' + site(x) + linkMapa(x) + "</div></article>";
        }).join("") + "</div>";
        if (secao === "cursos" && !filtro) h += '<h2 class="secao-tit">Ainda pesquisando</h2><div class="vazio">Estamos levantando opções verificadas de: <b>' + G.cursos_faltam.join(", ") +
          "</b>. Muitos colégios e clubes oferecem essas atividades no contraturno — pergunte na matrícula.</div>";
        alvo.innerHTML = h;
      };
    }
  };

  var conf = {
    bairros: [G.bairros, "tags", desenhos.bairros],
    colegios: [G.colegios, "tags", desenhos.lista(G.colegios, "tags", true)],
    cursos: [G.cursos, "cat", desenhos.lista(G.cursos, "cat", true)],
    academias: [G.academias, "tags", desenhos.lista(G.academias, "tags", true)],
    clubes: [G.clubes, "tags", desenhos.lista(G.clubes, "tags", true)],
    restaurantes: [G.restaurantes, "cat", desenhos.lista(G.restaurantes, "cat", false)]
  }[secao];

  document.getElementById("filtros").innerHTML = barraFiltros(conf[0], conf[1]);
  ligarFiltros(conf[2]);
  conf[2]();
  criarMapa(conf[0]);
})();
