// Formulário da família — perguntas definidas em ETAPAS; o resto (telas, resumo, envio) é automático.
(function () {
  var C = window.CONFIG || {};
  var CHAVE = "vidanova-formulario-v2";

  var ATIVIDADES = ["Futebol", "Natação", "Karatê", "Judô", "Jiu-jitsu", "Taekwondo", "Balé", "Dança (jazz, hip-hop…)",
    "Ginástica artística", "Tênis", "Padel", "Hóquei", "Rugby", "Vôlei", "Basquete", "Hipismo", "Piano", "Violão / guitarra",
    "Canto / coral", "Bateria", "Pintura / desenho", "Teatro", "Robótica / programação", "Xadrez", "Escoteiros", "Inglês extra", "Reforço escolar"];
  var IDIOMAS = ["Português", "Espanhol", "Inglês", "Alemão", "Francês", "Italiano", "Outro"];

  var SERVICOS = ["Escolher o bairro", "Encontrar e visitar casas", "Escolher colégio e matrícula", "Atividades dos filhos", "Rede de mães / pais", "Clubes", "Academias", "Plano de saúde, pediatra e médicos", "Abrir conta no banco", "Comprar ou importar carro", "Contratar empregada / babá", "Aulas de espanhol para adultos", "Mudança internacional de móveis", "Trazer os pets", "Documentação (indicamos parceiros)", "Tour de reconhecimento antes de mudar"];
  var CONJ = ["tem_conjuge", "Sim"], DOC = ["residencia", "Ainda não começamos|Em andamento"];
  var NIVEL = ["Nenhum", "Básico", "Intermediário", "Fluente"];
  var MOEDA = { id: "moeda", rot: "Moeda em que vocês pensam os valores", tipo: "uma", ops: ["Dólar (US$)", "Guarani (Gs.)", "Real (R$)"] };
  function temFilhos(d) { return parseInt(d.qtd_filhos || "0", 10) > 0; }
  function marcou(d, lista) { return (d.servicos || []).some(function (s) { return lista.indexOf(s) >= 0; }); }

  // tipos: texto, email, tel, numero, data, mes, area, escolha (select), uma (radio), varias (checkbox; "max" limita), escala (1–5)
  // etapa.mostrar = serviços que fazem a etapa aparecer; etapa.so = condição extra; campo.se = [campo, "valor|valor"] ou função
  var ETAPAS = [
    { id: "sobre", titulo: "Sobre vocês", intro: "Leva uns 2 minutos. O que você responder fica guardado neste aparelho até enviar.",
      campos: [
        { id: "nome", rot: "Seu nome completo", tipo: "texto", obrig: true },
        { id: "idioma_contato", rot: "Em que idioma prefere que falemos com você?", tipo: "uma", obrig: true, ops: ["Português", "Español", "English"] },
        { id: "whats", rot: "WhatsApp (com código do país)", tipo: "tel", obrig: true, ajuda: "Ex.: +55 11 98765-4321" },
        { id: "email", rot: "E-mail", tipo: "email", obrig: true },
        { id: "nacionalidade", rot: "Nacionalidade", tipo: "texto", obrig: true },
        { id: "origem", rot: "Cidade e país onde mora hoje", tipo: "texto", obrig: true },
        { id: "tem_conjuge", rot: "Vem com cônjuge ou parceiro(a)?", tipo: "uma", obrig: true, ops: ["Sim", "Não"] },
        { id: "qtd_filhos", rot: "Quantos filhos vêm morar no Paraguai?", tipo: "escolha", obrig: true, ops: ["0", "1", "2", "3", "4", "5", "6"] },
        { id: "quando", rot: "Quando pretendem chegar?", tipo: "mes", obrig: true },
        { id: "cidade", rot: "Cidade que imaginam morar", tipo: "uma", ops: ["Asunción", "Grande Asunción (Luque, Lambaré, San Lorenzo…)", "Encarnación", "Ciudad del Este", "Interior / mais tranquilo", "Ainda não sei"] },
        { id: "residencia", rot: "Situação da residência (documentos)", tipo: "uma", ops: ["Ainda não começamos", "Em andamento", "Já temos residência temporária", "Já temos residência permanente", "Não sei como funciona"] },
        { id: "viagem_doc", rot: "Quando pretendem vir ao Paraguai para a documentação?", tipo: "mes", se: DOC },
        { id: "escritorio_doc", rot: "Já têm um escritório ou advogado cuidando da documentação? Qual?", tipo: "texto", se: DOC },
        { id: "quem_paga", rot: "Quem vai pagar os custos da mudança?", tipo: "uma", obrig: true, ops: ["Nós mesmos", "A empresa paga tudo", "A empresa paga uma parte", "Ainda não sei"] },
        { id: "empresa", rot: "Nome da empresa ou instituição", tipo: "texto", se: ["quem_paga", "A empresa paga tudo|A empresa paga uma parte"] },
        { id: "faixa_custo", rot: "Quanto imaginam gastar por mês para viver aqui (tudo incluído)?", tipo: "uma", ajuda: "Valores em reais aproximados, com o dólar a R$ 5,70 (cotação de 04/12/2026).", ops: ["Até US$ 1.500 (≈ R$ 8.500)", "US$ 1.500 a 3.000 (≈ R$ 8.500 a 17.000)", "US$ 3.000 a 5.000 (≈ R$ 17.000 a 28.500)", "Mais de US$ 5.000 (≈ R$ 28.500)", "Ainda não sei"] }
      ],
      repetir: { por: "qtd_filhos", nome: "Filho(a)", prefixo: "f", campos: [
        { id: "nasc", rot: "Data de nascimento", tipo: "data", obrig: true }
      ] } },
    { id: "ajuda", titulo: "Em que podemos ajudar?", intro: "Marque tudo o que interessa. As próximas perguntas serão só sobre o que você marcar.",
      campos: [
        { id: "servicos", rot: "Em que vocês querem nossa ajuda?", tipo: "varias", obrig: true, ops: SERVICOS },
        { id: "como_conheceu", rot: "Como nos conheceu?", tipo: "uma", ops: ["Grupo de brasileiros (WhatsApp/Facebook)", "Escritório de documentação", "Indicação de amigo", "Empresa onde vou trabalhar", "Instagram", "Google", "Outro"] }
      ] },
    { id: "bairro", titulo: "Bairro e rotina", mostrar: ["Escolher o bairro", "Encontrar e visitar casas", "Tour de reconhecimento antes de mudar"],
      campos: [
        { id: "local_trabalho", rot: "Já sabem onde vão trabalhar? (bairro, empresa ou região)", tipo: "texto", ajuda: "Deixe em branco se for remoto ou se ainda não sabem." },
        { id: "home_office", rot: "Quantos dias por semana alguém trabalha de casa?", tipo: "escolha", ops: ["Nenhum", "1–2 dias", "3–4 dias", "Todos os dias"] },
        { id: "tempo_max", rot: "Tempo máximo aceitável de casa até a escola", tipo: "uma", ops: ["Até 10 min", "Até 20 min", "Até 30 min", "Tanto faz"] },
        { id: "a_pe", rot: "Gostariam de fazer coisas a pé (mercado, padaria, praça)?", tipo: "uma", ops: ["Muito importante", "Seria bom", "Não faz diferença"] },
        { id: "prioridades_top3", rot: "Escolha as 3 coisas mais importantes no bairro", tipo: "varias", max: 3, ops: ["Segurança", "Silêncio e tranquilidade", "Perto da escola", "Perto do trabalho", "Restaurantes e cafés perto", "Shopping perto", "Parques e áreas verdes", "Condomínio fechado", "Academia perto", "Vida noturna", "Comunidade brasileira perto", "Igreja / templo perto", "Hospitais e clínicas perto", "Supermercado perto"] },
        { id: "fim_semana", rot: "Como a família costuma passar o fim de semana?", tipo: "varias", ops: ["Em casa / churrasco", "Clube", "Parques e ao ar livre", "Shopping e cinema", "Restaurantes", "Igreja", "Esportes", "Viagens curtas", "Eventos culturais"] }
      ] },
    { id: "casa", titulo: "A casa", mostrar: ["Encontrar e visitar casas"],
      campos: [
        { id: "alugar_comprar", rot: "Alugar ou comprar?", tipo: "uma", obrig: true, ops: ["Alugar", "Comprar", "Alugar primeiro e comprar depois", "Ainda não sabemos"] },
        { id: "tipo_casa", rot: "Tipo de imóvel", tipo: "varias", obrig: true, ops: ["Apartamento", "Casa de rua", "Casa em condomínio fechado", "Dúplex / sobrado", "Tanto faz"] },
        { id: "quartos", rot: "Quartos", tipo: "escolha", obrig: true, ops: ["1", "2", "3", "4", "5 ou mais"] },
        { id: "itens_casa", rot: "Precisa ter", tipo: "varias", ops: ["Suíte", "Escritório / home office", "Quintal ou jardim", "Piscina", "Churrasqueira (quincho)", "Área de lazer no prédio", "Dependência de serviço", "Mobiliado", "Aceita pets", "Gerador / energia de reserva", "Ar-condicionado em todos os quartos"] },
        { id: "entrada", rot: "Quando precisam da casa?", tipo: "mes" },
        { id: "casa_obs", rot: "Algo mais sobre a casa?", tipo: "area" },
        MOEDA,
        { id: "orc_aluguel", rot: "Aluguel por mês (até)", tipo: "numero", min: 0, se: ["alugar_comprar", "!Comprar"] },
        { id: "orc_compra", rot: "Valor para comprar o imóvel (até)", tipo: "numero", min: 0, se: ["alugar_comprar", "Comprar|Alugar primeiro e comprar depois"] }
      ] },
    { id: "escola", titulo: "Escola", mostrar: ["Escolher colégio e matrícula"], so: temFilhos, soTexto: "e tiverem filhos",
      campos: [
        { id: "moeda", rot: MOEDA.rot, tipo: "uma", ops: MOEDA.ops, se: function (d) { return !marcou(d, ["Encontrar e visitar casas"]); }, seTexto: "Só aparece se a etapa “A casa” não aparecer" },
        { id: "orc_escola", rot: "Colégio, por filho, por mês (até)", tipo: "numero", min: 0 }
      ],
      repetir: { por: "qtd_filhos", nome: "Filho(a)", prefixo: "f", campos: [
        { id: "serie", rot: "Série / ano escolar atual", tipo: "texto", ajuda: "Ex.: 3º ano do fundamental, berçário, ainda não estuda" },
        { id: "idiomas", rot: "Idiomas que fala", tipo: "varias", ops: IDIOMAS },
        { id: "escola_tipo", rot: "Que tipo de escola vocês procuram?", tipo: "varias", ops: ["Bilíngue espanhol-inglês", "Internacional (diploma IB / americano)", "Alemã", "Francesa", "Italiana", "Católica / religiosa", "Laica", "Pedagogia alternativa (Montessori, Waldorf…)", "Escola pública", "Ainda não sei"] },
        { id: "turno", rot: "Turno preferido", tipo: "uma", ops: ["Manhã", "Tarde", "Integral", "Tanto faz"] },
        { id: "necessidades", rot: "Algum apoio especial na escola?", tipo: "area", ajuda: "Ex.: TDAH, autismo, dislexia, altas habilidades, alergias alimentares. Só usamos para escolher escolas preparadas." }
      ] } },
    { id: "atividades", titulo: "Atividades dos filhos", mostrar: ["Atividades dos filhos"], so: temFilhos, soTexto: "e tiverem filhos",
      campos: [
        { id: "moeda", rot: MOEDA.rot, tipo: "uma", ops: MOEDA.ops, se: function (d) { return !marcou(d, ["Encontrar e visitar casas", "Escolher colégio e matrícula"]); }, seTexto: "Só aparece se as etapas “A casa” e “Escola” não aparecerem" },
        { id: "orc_atividades", rot: "Atividades extras dos filhos, total por mês (até)", tipo: "numero", min: 0 }
      ],
      repetir: { por: "qtd_filhos", nome: "Filho(a)", prefixo: "f", campos: [
        { id: "ativ_hoje", rot: "Atividades que já faz hoje", tipo: "varias", ops: ATIVIDADES },
        { id: "ativ_quer", rot: "Atividades que gostaria de começar aqui", tipo: "varias", ops: ATIVIDADES },
        { id: "ativ_outras", rot: "Outras atividades ou talentos", tipo: "texto" }
      ] } },
    { id: "adultos", titulo: "Vida dos adultos", mostrar: ["Clubes", "Academias", "Aulas de espanhol para adultos", "Rede de mães / pais"],
      campos: [
        { id: "espanhol", rot: "Seu nível de espanhol", tipo: "uma", ops: NIVEL },
        { id: "c_espanhol", rot: "Nível de espanhol do cônjuge", tipo: "uma", ops: NIVEL, se: CONJ },
        { id: "c_trabalho", rot: "Como o cônjuge vai trabalhar no Paraguai?", tipo: "uma", se: CONJ, ops: ["Remoto (para empresa de fora)", "Emprego em empresa no Paraguai", "Vou empreender / abrir empresa", "Aposentado(a) / não vai trabalhar", "Quer procurar trabalho aqui", "Ainda não sabe"] },
        { id: "c_hobbies", rot: "Esportes, hobbies e interesses do cônjuge", tipo: "area", ajuda: "Ex.: corrida, tênis, leitura, igreja, voluntariado, vinho…", se: CONJ },
        { id: "atividades_adultos", rot: "Atividades para os adultos", tipo: "varias", ops: ["Academia", "Pilates / yoga", "Corrida", "Tênis / padel", "Golfe", "Natação", "Aulas de espanhol", "Grupos de leitura", "Voluntariado", "Networking de negócios", "Cursos de culinária"] },
        { id: "rede_maes", rot: "Gostaria de entrar numa rede de apoio de mães / pais que também se mudaram?", tipo: "uma", ops: ["Sim, muito", "Talvez", "Não"] },
        { id: "religiao", rot: "Religião", tipo: "texto", ajuda: "Só para indicar igrejas, templos ou escolas compatíveis." }
      ] },
    { id: "saude", titulo: "Saúde", mostrar: ["Plano de saúde, pediatra e médicos"],
      campos: [
        { id: "alimentacao", rot: "Alimentação especial na família", tipo: "varias", ops: ["Nenhuma", "Vegetariana", "Vegana", "Sem glúten (celíacos)", "Sem lactose", "Kosher", "Halal", "Alergias"] },
        { id: "saude", rot: "Alguém precisa de acompanhamento médico regular?", tipo: "area", ajuda: "Ex.: pediatra, endocrinologista, fisioterapia. Usamos só para indicar clínicas perto de casa." }
      ] },
    { id: "pets", titulo: "Pets", mostrar: ["Trazer os pets"],
      campos: [
        { id: "pets", rot: "Pets", tipo: "varias", ops: ["Nenhum", "Cachorro pequeno", "Cachorro médio", "Cachorro grande", "Gato", "Outro"] }
      ] },
    { id: "mudanca", titulo: "Mudança e carro", mostrar: ["Mudança internacional de móveis", "Comprar ou importar carro"],
      campos: [
        { id: "mudanca_moveis", rot: "Vão trazer móveis / fazer mudança internacional?", tipo: "uma", ops: ["Sim, mudança completa", "Só algumas coisas (malas, caixas)", "Não, vamos comprar tudo aqui", "Ainda não sabemos"] },
        { id: "carros", rot: "Carro", tipo: "uma", ops: ["Vamos trazer o nosso", "Vamos comprar aqui", "Vamos alugar", "Não pretendemos ter carro"] }
      ] },
    { id: "pedidos", titulo: "Outros pedidos", mostrar: ["Abrir conta no banco", "Contratar empregada / babá", "Documentação (indicamos parceiros)"],
      campos: [
        { id: "outros_pedidos", rot: "Conte o que vocês precisam", tipo: "area", ajuda: "Banco, empregada / babá, documentação: o que já resolveram e o que falta." }
      ] },
    { id: "fim", titulo: "Para terminar",
      campos: [
        { id: "obs", rot: "Alguma coisa que não perguntamos e é importante para vocês?", tipo: "area" },
        { id: "consentimento", rot: "Autorizo a " + (C.marca || "consultoria") + " a usar estas informações só para planejar a mudança da minha família. Não compartilhamos com terceiros sem a minha autorização.", tipo: "varias", obrig: true, ops: ["Sim, autorizo"] }
      ] }
  ];
  window.FORM_ETAPAS = ETAPAS;                       // usado pela página perguntas.html
  if (!document.getElementById("formulario")) return;

  var dados = carregar();
  // só as etapas ligadas ao que a família marcou em "Em que podemos ajudar?"
  function etapas() {
    return ETAPAS.filter(function (e) { return (!e.mostrar || marcou(dados, e.mostrar)) && (!e.so || e.so(dados)); });
  }
  var etapa = Math.min(dados.__etapa || 0, etapas().length);   // etapas().length = tela de resumo
  var raiz = document.getElementById("formulario");

  function carregar() { try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { return {}; } }
  function salvar() {
    dados.__etapa = etapa;
    try { localStorage.setItem(CHAVE, JSON.stringify(dados)); } catch (e) {}
    var s = document.getElementById("salvo");
    if (s) s.textContent = "Respostas guardadas neste aparelho ✓";
  }

  function visivel(c, pref) {
    if (!c.se) return true;
    if (typeof c.se === "function") return c.se(dados);
    var v = String(dados[(pref || "") + c.se[0]] !== undefined ? dados[(pref || "") + c.se[0]] : dados[c.se[0]] || "");
    var regra = c.se[1], neg = regra[0] === "!";
    var ok = regra.replace("!", "").split("|").indexOf(v) >= 0;
    return neg ? (v !== "" && !ok) : ok;
  }

  function camposDaEtapa(e) {
    var lista = e.campos.map(function (c) { return { c: c, chave: c.id }; });
    if (e.repetir) {
      var n = parseInt(dados[e.repetir.por] || "0", 10), rep = [];
      for (var i = 1; i <= n; i++) e.repetir.campos.forEach(function (c) {
        rep.push({ c: c, chave: e.repetir.prefixo + i + "_" + c.id, grupo: i });
      });
      // os filhos entram logo depois da pergunta "quantos"; se ela não está nesta etapa, entram no começo
      var pos = lista.map(function (x) { return x.c.id; }).indexOf(e.repetir.por) + 1;
      lista.splice.apply(lista, [pos, 0].concat(rep));
    }
    return lista;
  }

  function htmlCampo(c, chave) {
    var v = dados[chave], id = "c_" + chave;
    var rot = esc(c.rot) + (c.obrig ? "" : (c.tipo === "varias" || c.tipo === "escala" ? "" : ' <span class="opc">(opcional)</span>'));
    var dica = c.max ? ' <span class="opc">(marque até ' + c.max + ")</span>" : c.tipo === "varias" && !c.obrig ? ' <span class="opc">(marque quantas quiser)</span>' : "";
    var h = '<div class="campo" data-chave="' + chave + '">';
    var ajuda = c.ajuda ? '<div class="ajuda">' + esc(c.ajuda) + "</div>" : "";
    var t = { texto: "text", email: "email", tel: "tel", numero: "number", data: "date", mes: "month" }[c.tipo];
    if (t) {
      h += '<label for="' + id + '">' + rot + "</label>" + ajuda + '<input id="' + id + '" type="' + t + '" data-k="' + chave + '"' +
        (c.min !== undefined ? ' min="' + c.min + '"' : "") + (c.max !== undefined ? ' max="' + c.max + '"' : "") +
        (t === "number" ? ' inputmode="numeric"' : "") + ' value="' + esc(v || "") + '">';
    } else if (c.tipo === "area") {
      h += '<label for="' + id + '">' + rot + "</label>" + ajuda + '<textarea id="' + id + '" data-k="' + chave + '">' + esc(v || "") + "</textarea>";
    } else if (c.tipo === "escolha") {
      h += '<label for="' + id + '">' + rot + "</label>" + ajuda + '<select id="' + id + '" data-k="' + chave + '"><option value="">Escolha…</option>' +
        c.ops.map(function (o) { return "<option" + (o === v ? " selected" : "") + ">" + esc(o) + "</option>"; }).join("") + "</select>";
    } else if (c.tipo === "uma" || c.tipo === "varias") {
      var tp = c.tipo === "uma" ? "radio" : "checkbox", sel = c.tipo === "varias" ? (v || []) : [v];
      h += '<div class="rot">' + rot + dica + "</div>" + ajuda +
        '<div class="marcas">' + c.ops.map(function (o) {
          return '<label><input type="' + tp + '" name="' + chave + '" data-k="' + chave + '"' + (c.max ? ' data-max="' + c.max + '"' : "") + ' value="' + esc(o) + '"' + (sel.indexOf(o) >= 0 ? " checked" : "") + ">" + esc(o) + "</label>";
        }).join("") + "</div>";
    } else if (c.tipo === "escala") {
      var val = v || {};
      h += '<div class="rot">' + rot + "</div>" + ajuda + '<div class="escala">' + c.itens.map(function (it, j) {
        return "<span>" + esc(it) + '</span><span class="pts">' + [1, 2, 3, 4, 5].map(function (p) {
          return '<label><input type="radio" name="' + chave + "_" + j + '" data-k="' + chave + '" data-item="' + esc(it) + '" value="' + p + '"' + (val[it] == p ? " checked" : "") + ">" + p + "</label>";
        }).join("") + "</span>";
      }).join("") + "</div>";
    }
    return h + '<div class="erro" hidden></div></div>';
  }

  function desenhar() {
    var LISTA = etapas(), total = LISTA.length;
    if (etapa > total) etapa = total;
    var barra = '<div class="progresso">' + LISTA.map(function (_, i) { return "<i class=\"" + (i < etapa ? "feito" : i === etapa ? "atual" : "") + "\"></i>"; }).join("") + "</div>";
    if (etapa >= total) return desenharResumo(barra);
    var e = LISTA[etapa];
    var h = barra + '<div class="etapa-nome">Etapa ' + (etapa + 1) + " de " + total + "</div>" +
      '<section class="etapa"><h2>' + esc(e.titulo) + "</h2>" + (e.intro ? '<p class="intro">' + esc(e.intro) + "</p>" : "");
    var grupoAtual = 0;
    camposDaEtapa(e).forEach(function (x) {
      if (!x.grupo && grupoAtual) { h += "</div>"; grupoAtual = 0; }
      if (x.grupo && x.grupo !== grupoAtual) {
        if (grupoAtual) h += "</div>";
        grupoAtual = x.grupo;
        var idade = x.c.id === "nasc" ? "" : idadeDe(dados[e.repetir.prefixo + x.grupo + "_nasc"]);
        h += '<div class="filho"><h3>' + esc(e.repetir.nome) + " " + x.grupo + (idade ? " · " + idade : "") + "</h3>";
      }
      if (visivel(x.c, x.grupo ? e.repetir.prefixo + x.grupo + "_" : "")) h += htmlCampo(x.c, x.chave);
    });
    if (grupoAtual) h += "</div>";
    h += '<div class="nav-form">' + (etapa > 0 ? '<button class="botao sec" type="button" id="voltar">← Voltar</button>' : "<span></span>") +
      '<button class="botao verde" type="button" id="avancar">' + (etapa === total - 1 ? "Ver resumo →" : "Continuar →") + "</button></div>" +
      '<div class="salvo" id="salvo"></div></section>';
    raiz.innerHTML = h;
    ligar();
  }

  function ligar() {
    raiz.querySelectorAll("[data-k]").forEach(function (el) {
      el.addEventListener(el.tagName === "INPUT" && /text|email|tel|number|date|month/.test(el.type) || el.tagName === "TEXTAREA" ? "input" : "change", function () {
        // "marque até 3": não deixa marcar a quarta
        if (el.dataset.max && el.checked && raiz.querySelectorAll('input[data-k="' + el.dataset.k + '"]:checked').length > +el.dataset.max) {
          el.checked = false;
          var er = el.closest(".campo").querySelector(".erro");
          er.hidden = false; er.textContent = "Escolha no máximo " + el.dataset.max + ". Desmarque uma para trocar.";
          return;
        }
        ler(el);
        salvar();
        // respostas de escolha podem mostrar/esconder outras perguntas: redesenha mantendo a posição
        if (el.type === "radio" || el.tagName === "SELECT") { var y = scrollY; desenhar(); scrollTo(0, y); }
      });
    });
    var v = document.getElementById("voltar"), a = document.getElementById("avancar");
    if (v) v.onclick = function () { etapa--; salvar(); desenhar(); scrollTo(0, 0); };
    if (a) a.onclick = function () { if (validar()) { etapa++; salvar(); desenhar(); scrollTo(0, 0); } };
  }

  function ler(el) {
    var k = el.dataset.k;
    if (el.type === "checkbox") {
      dados[k] = Array.prototype.map.call(raiz.querySelectorAll('input[data-k="' + k + '"]:checked'), function (i) { return i.value; });
    } else if (el.dataset.item) {
      dados[k] = dados[k] || {}; dados[k][el.dataset.item] = +el.value;
    } else dados[k] = el.value;
  }

  function vazio(v) { return v === undefined || v === "" || (Array.isArray(v) && !v.length); }

  function validar() {
    var ok = true, primeiro = null, e = etapas()[etapa];
    camposDaEtapa(e).forEach(function (x) {
      var el = raiz.querySelector('.campo[data-chave="' + x.chave + '"]');
      if (!el) return;
      var err = el.querySelector(".erro"), v = dados[x.chave], msg = "";
      if (x.c.obrig && vazio(v)) msg = "Responda esta pergunta para continuar.";
      else if (x.c.tipo === "email" && v && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) msg = "Confira o e-mail.";
      else if (x.c.tipo === "tel" && v && v.replace(/\D/g, "").length < 8) msg = "Confira o número (com código do país).";
      err.hidden = !msg; err.textContent = msg;
      el.classList.toggle("invalido", !!msg);
      if (msg) { ok = false; primeiro = primeiro || el; }
    });
    if (primeiro) primeiro.scrollIntoView({ behavior: "smooth", block: "center" });
    return ok;
  }

  function idadeDe(nasc) {
    if (!nasc) return "";
    var d = new Date(nasc + "T12:00"), h = new Date(), a = h.getFullYear() - d.getFullYear();
    if (h < new Date(h.getFullYear(), d.getMonth(), d.getDate())) a--;
    return a >= 1 ? a + (a === 1 ? " ano" : " anos") : "menos de 1 ano";
  }

  function fmt(c, v) {
    if (vazio(v)) return "";
    if (c.tipo === "escala") return Object.keys(v).sort(function (a, b) { return v[b] - v[a]; }).map(function (k) { return k + ": " + v[k]; }).join(" · ");
    if (Array.isArray(v)) return v.join(", ");
    if (c.tipo === "data") return v.split("-").reverse().join("/") + " (" + idadeDe(v) + ")";
    if (c.tipo === "mes") return v.split("-").reverse().join("/");
    if (c.tipo === "numero" && /^orc_/.test(c.id)) return (dados.moeda || "") + " " + Number(v).toLocaleString("pt-BR");
    return String(v);
  }

  // Lista [{titulo, linhas:[[rotulo, valor]]}] com tudo o que foi respondido
  function blocos() {
    var out = [];
    etapas().forEach(function (e) {
      var b = { titulo: e.titulo, linhas: [] }, filhos = [], grupo = 0;
      camposDaEtapa(e).forEach(function (x) {
        var pref = x.grupo ? e.repetir.prefixo + x.grupo + "_" : "";
        if (!visivel(x.c, pref) || x.c.id === "consentimento") return;
        var t = fmt(x.c, dados[x.chave]);
        if (!t) return;
        if (!x.grupo) return b.linhas.push([x.c.rot, t]);
        if (x.grupo !== grupo) { grupo = x.grupo; filhos.push(["—", e.repetir.nome + " " + grupo]); }
        filhos.push([x.c.rot, t]);
      });
      b.linhas = b.linhas.concat(filhos);   // filhos sempre no fim do bloco
      if (b.linhas.length) out.push(b);
    });
    return out;
  }

  function texto() {
    return "*Formulário da família — " + (C.marca || "") + "*\n" + blocos().map(function (b) {
      return "\n*" + b.titulo.toUpperCase() + "*\n" + b.linhas.map(function (l) { return l[0] === "—" ? "▸ " + l[1] : "• " + l[0] + ": " + l[1]; }).join("\n");
    }).join("\n");
  }

  function desenharResumo(barra) {
    var h = barra + '<div class="etapa-nome">Resumo</div><section class="etapa resumo-form"><h2>Confira e envie</h2>' +
      '<p class="intro nao-imprimir">Revise as respostas. Se algo estiver errado, volte e corrija — nada se perde.</p>' +
      '<p class="mudo pequeno">Família de <b>' + esc(dados.nome || "") + "</b> · preenchido em " + new Date().toLocaleDateString("pt-BR") + "</p>";
    blocos().forEach(function (b) {
      h += "<h3>" + esc(b.titulo) + "</h3><dl>" + b.linhas.map(function (l) {
        return l[0] === "—" ? '<dt style="grid-column:1/-1;font-weight:700;color:var(--tinta);margin-top:8px">' + esc(l[1]) + "</dt>" : "<dt>" + esc(l[0]) + "</dt><dd>" + esc(l[1]) + "</dd>";
      }).join("") + "</dl>";
    });
    var semZap = !C.whatsapp, semMail = !C.web3formsKey;
    h += '<div class="envio">' +
      '<button class="botao verde" id="env-zap" type="button"' + (semZap ? " disabled title=\"WhatsApp da consultoria ainda não configurado\"" : "") + ">Enviar por WhatsApp</button>" +
      '<button class="botao" id="env-mail" type="button"' + (semMail ? " disabled title=\"E-mail da consultoria ainda não configurado\"" : "") + ">Enviar por e-mail</button>" +
      '<button class="botao sec" id="pdf" type="button">Baixar PDF / imprimir</button></div>' +
      '<div class="status" id="status"></div>' +
      '<div class="oferta nao-imprimir"><h3>Próximo passo: o Plano de Vida da sua família</h3>' +
      "<p>Bairros que combinam com vocês, colégios, atividades e custo de vida estimado, num plano feito sob medida.</p>" +
      (C.precoPlano ? '<div class="preco-plano">' + esc(C.precoPlano) + "</div>" : "") +
      '<button class="botao" id="plano" type="button"' + (semZap ? " disabled title=\"WhatsApp da consultoria ainda não configurado\"" : "") + ">Quero o meu Plano de Vida</button></div>" +
      '<div class="nav-form"><button class="botao sec" type="button" id="voltar">← Voltar e corrigir</button>' +
      '<button class="botao sec" type="button" id="limpar">Apagar e começar de novo</button></div></section>';
    raiz.innerHTML = h;
    document.getElementById("voltar").onclick = function () { etapa = etapas().length - 1; salvar(); desenhar(); scrollTo(0, 0); };
    document.getElementById("limpar").onclick = function () {
      if (confirm("Apagar todas as respostas deste aparelho?")) { localStorage.removeItem(CHAVE); dados = {}; etapa = 0; desenhar(); scrollTo(0, 0); }
    };
    document.getElementById("pdf").onclick = function () { print(); };
    document.getElementById("plano").onclick = function () {
      window.open("https://wa.me/" + C.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent("Quero o Plano de Vida\n\n" + texto()), "_blank");
      status("ok", "Abrimos o WhatsApp com o seu pedido do Plano de Vida. Só falta tocar em enviar lá.");
    };
    document.getElementById("env-zap").onclick = function () {
      window.open("https://wa.me/" + C.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(texto()), "_blank");
      status("ok", "Abrimos o WhatsApp com as respostas. Só falta tocar em enviar lá.");
    };
    document.getElementById("env-mail").onclick = function () {
      var bt = this; bt.disabled = true; status("", "Enviando…");
      var corpo = { access_key: C.web3formsKey, subject: (C.assuntoPrefixo ? C.assuntoPrefixo + " " : "") + "Formulário da família — " + (dados.nome || ""),
        from_name: C.marca || "Formulário", replyto: dados.email || "" };
      blocos().forEach(function (b) {
        var grupo = "";
        b.linhas.forEach(function (l) {
          if (l[0] === "—") { grupo = l[1] + " · "; return; }
          corpo[b.titulo + " · " + grupo + l[0]] = l[1];
        });
      });
      fetch("https://api.web3forms.com/submit", {
        // FormData (sem cabeçalhos especiais) evita a "pré-checagem" do navegador, que alguns serviços recusam
        method: "POST", headers: { Accept: "application/json" }, body: (function () { var fd = new FormData(); Object.keys(corpo).forEach(function (k) { fd.append(k, corpo[k]); }); return fd; })()
      }).then(function (r) { return r.json(); }).then(function (r) {
        if (String(r.success) === "true") status("ok", "Recebemos suas respostas! Vamos falar com você em breve.");
        else { status("ruim", "Não deu para enviar por e-mail agora. Tente pelo WhatsApp ou baixe o PDF."); bt.disabled = false; }
      }).catch(function () { status("ruim", "Sem conexão. Tente de novo, use o WhatsApp ou baixe o PDF."); bt.disabled = false; });
    };
  }

  function status(cls, msg) { var s = document.getElementById("status"); s.className = "status " + cls; s.textContent = msg; }

  desenhar();
})();
