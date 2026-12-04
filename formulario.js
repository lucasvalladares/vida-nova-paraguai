// Formulário da família — perguntas definidas em ETAPAS; o resto (telas, resumo, envio) é automático.
(function () {
  var C = window.CONFIG || {};
  var CHAVE = "vidanova-formulario-v1";

  var ATIVIDADES = ["Futebol", "Natação", "Karatê", "Judô", "Jiu-jitsu", "Taekwondo", "Balé", "Dança (jazz, hip-hop…)",
    "Ginástica artística", "Tênis", "Padel", "Hóquei", "Rugby", "Vôlei", "Basquete", "Hipismo", "Piano", "Violão / guitarra",
    "Canto / coral", "Bateria", "Pintura / desenho", "Teatro", "Robótica / programação", "Xadrez", "Escoteiros", "Inglês extra", "Reforço escolar"];
  var IDIOMAS = ["Português", "Espanhol", "Inglês", "Alemão", "Francês", "Italiano", "Outro"];

  // tipos: texto, email, tel, numero, data, mes, area, escolha (select), uma (radio), varias (checkbox), escala (1–5)
  var ETAPAS = [
    { id: "quem", titulo: "Quem está preenchendo", intro: "Vamos começar por você. Leva uns 10 minutos e o que você responder fica guardado neste aparelho até enviar.",
      campos: [
        { id: "nome", rot: "Seu nome completo", tipo: "texto", obrig: true },
        { id: "papel", rot: "Você é…", tipo: "uma", obrig: true, ops: ["Mãe", "Pai", "Responsável único(a) pela família", "Outro membro da família"] },
        { id: "idade", rot: "Sua idade", tipo: "numero", min: 16, max: 100 },
        { id: "whats", rot: "WhatsApp (com código do país)", tipo: "tel", obrig: true, ajuda: "Ex.: +55 11 98765-4321" },
        { id: "email", rot: "E-mail", tipo: "email", obrig: true },
        { id: "nacionalidade", rot: "Nacionalidade", tipo: "texto", obrig: true },
        { id: "origem", rot: "Cidade e país onde mora hoje", tipo: "texto", obrig: true },
        { id: "profissao", rot: "Profissão", tipo: "texto" },
        { id: "trabalho_py", rot: "Como vai trabalhar no Paraguai?", tipo: "uma", ops: ["Remoto (para empresa de fora)", "Emprego em empresa no Paraguai", "Vou empreender / abrir empresa", "Aposentado(a) / não vou trabalhar", "Ainda não sei"] },
        { id: "idiomas", rot: "Idiomas que você fala", tipo: "varias", ops: IDIOMAS },
        { id: "espanhol", rot: "Seu nível de espanhol", tipo: "uma", ops: ["Nenhum", "Básico", "Intermediário", "Fluente"] }
      ] },
    { id: "conjuge", titulo: "Cônjuge ou parceiro(a)",
      campos: [
        { id: "tem_conjuge", rot: "Vem com cônjuge ou parceiro(a)?", tipo: "uma", obrig: true, ops: ["Sim", "Não"] },
        { id: "c_nome", rot: "Nome", tipo: "texto", se: ["tem_conjuge", "Sim"] },
        { id: "c_idade", rot: "Idade", tipo: "numero", min: 16, max: 100, se: ["tem_conjuge", "Sim"] },
        { id: "c_profissao", rot: "Profissão", tipo: "texto", se: ["tem_conjuge", "Sim"] },
        { id: "c_trabalho", rot: "Como vai trabalhar no Paraguai?", tipo: "uma", se: ["tem_conjuge", "Sim"], ops: ["Remoto (para empresa de fora)", "Emprego em empresa no Paraguai", "Vou empreender / abrir empresa", "Aposentado(a) / não vai trabalhar", "Quer procurar trabalho aqui", "Ainda não sabe"] },
        { id: "c_idiomas", rot: "Idiomas que fala", tipo: "varias", ops: IDIOMAS, se: ["tem_conjuge", "Sim"] },
        { id: "c_espanhol", rot: "Nível de espanhol", tipo: "uma", ops: ["Nenhum", "Básico", "Intermediário", "Fluente"], se: ["tem_conjuge", "Sim"] },
        { id: "c_hobbies", rot: "Esportes, hobbies e interesses", tipo: "area", ajuda: "Ex.: corrida, tênis, leitura, igreja, voluntariado, vinho…", se: ["tem_conjuge", "Sim"] }
      ] },
    { id: "filhos", titulo: "Filhos", intro: "Para cada filho, contamos idade, escola e atividades — é daqui que montamos a lista de colégios e aulas.",
      campos: [
        { id: "qtd_filhos", rot: "Quantos filhos vêm morar no Paraguai?", tipo: "escolha", obrig: true, ops: ["0", "1", "2", "3", "4", "5", "6"] },
        { id: "gestante", rot: "Há um bebê a caminho?", tipo: "uma", ops: ["Não", "Sim"] }
      ],
      repetir: { por: "qtd_filhos", nome: "Filho(a)", prefixo: "f", campos: [
        { id: "nome", rot: "Nome", tipo: "texto" },
        { id: "nasc", rot: "Data de nascimento", tipo: "data", obrig: true },
        { id: "serie", rot: "Série / ano escolar atual", tipo: "texto", ajuda: "Ex.: 3º ano do fundamental, berçário, ainda não estuda" },
        { id: "idiomas", rot: "Idiomas que fala", tipo: "varias", ops: IDIOMAS },
        { id: "escola_tipo", rot: "Que tipo de escola vocês procuram?", tipo: "varias", ops: ["Bilíngue espanhol-inglês", "Internacional (diploma IB / americano)", "Alemã", "Francesa", "Italiana", "Católica / religiosa", "Laica", "Pedagogia alternativa (Montessori, Waldorf…)", "Escola pública", "Ainda não sei"] },
        { id: "turno", rot: "Turno preferido", tipo: "uma", ops: ["Manhã", "Tarde", "Integral", "Tanto faz"] },
        { id: "ativ_hoje", rot: "Atividades que já faz hoje", tipo: "varias", ops: ATIVIDADES },
        { id: "ativ_quer", rot: "Atividades que gostaria de começar aqui", tipo: "varias", ops: ATIVIDADES },
        { id: "ativ_outras", rot: "Outras atividades ou talentos", tipo: "texto" },
        { id: "necessidades", rot: "Algum apoio especial na escola? (opcional)", tipo: "area", ajuda: "Ex.: TDAH, autismo, dislexia, altas habilidades, alergias alimentares. Só usamos para escolher escolas preparadas." }
      ] } },
    { id: "outros", titulo: "Outros membros e pets",
      campos: [
        { id: "outros_membros", rot: "Mais alguém vem morar com vocês?", tipo: "varias", ops: ["Avós", "Outros parentes", "Babá / funcionária que vem junto", "Ninguém mais"] },
        { id: "outros_det", rot: "Conte um pouco (idades, necessidades)", tipo: "area" },
        { id: "pets", rot: "Pets", tipo: "varias", ops: ["Nenhum", "Cachorro pequeno", "Cachorro médio", "Cachorro grande", "Gato", "Outro"] },
        { id: "pets_qtd", rot: "Quantos pets?", tipo: "numero", min: 0, max: 20 }
      ] },
    { id: "mudanca", titulo: "A mudança",
      campos: [
        { id: "quando", rot: "Quando pretendem chegar?", tipo: "mes", obrig: true },
        { id: "motivo", rot: "Por que o Paraguai?", tipo: "varias", ops: ["Segurança", "Custo de vida", "Impostos / negócios", "Trabalho", "Qualidade de vida", "Família ou amigos já moram aqui", "Educação dos filhos", "Aposentadoria"] },
        { id: "cidade", rot: "Cidade que imaginam morar", tipo: "uma", ops: ["Asunción", "Grande Asunción (Luque, Lambaré, San Lorenzo…)", "Encarnación", "Ciudad del Este", "Interior / mais tranquilo", "Ainda não sei"] },
        { id: "visitou", rot: "Já conhecem o Paraguai?", tipo: "uma", ops: ["Nunca vieram", "Vieram a passeio", "Já moraram aqui", "Já estão morando aqui"] },
        { id: "residencia", rot: "Situação da residência (documentos)", tipo: "uma", ops: ["Ainda não começamos", "Em andamento", "Já temos residência temporária", "Já temos residência permanente", "Não sei como funciona"] },
        { id: "tempo", rot: "Por quanto tempo pensam ficar?", tipo: "uma", ops: ["Até 1 ano", "1 a 3 anos", "Mais de 3 anos", "Para sempre", "Ainda não sabemos"] },
        { id: "mudanca_moveis", rot: "Vão trazer móveis / fazer mudança internacional?", tipo: "uma", ops: ["Sim, mudança completa", "Só algumas coisas (malas, caixas)", "Não, vamos comprar tudo aqui", "Ainda não sabemos"] }
      ] },
    { id: "rotina", titulo: "Rotina e deslocamento",
      campos: [
        { id: "local_trabalho", rot: "Já sabem onde vão trabalhar? (bairro, empresa ou região)", tipo: "texto", ajuda: "Deixe em branco se for remoto ou se ainda não sabem." },
        { id: "home_office", rot: "Quantos dias por semana alguém trabalha de casa?", tipo: "escolha", ops: ["Nenhum", "1–2 dias", "3–4 dias", "Todos os dias"] },
        { id: "tempo_max", rot: "Tempo máximo aceitável de casa até a escola", tipo: "uma", ops: ["Até 10 min", "Até 20 min", "Até 30 min", "Tanto faz"] },
        { id: "carros", rot: "Carro", tipo: "uma", ops: ["Vamos trazer o nosso", "Vamos comprar aqui", "Vamos alugar", "Não pretendemos ter carro"] },
        { id: "qtd_carros", rot: "Quantos carros a família vai ter?", tipo: "escolha", ops: ["0", "1", "2", "3 ou mais"] },
        { id: "a_pe", rot: "Gostariam de fazer coisas a pé (mercado, padaria, praça)?", tipo: "uma", ops: ["Muito importante", "Seria bom", "Não faz diferença"] }
      ] },
    { id: "estilo", titulo: "Estilo de vida", intro: "De 1 (não importa) a 5 (muito importante). Isso define o bairro ideal.",
      campos: [
        { id: "prioridades", rot: "O que é importante no bairro?", tipo: "escala", itens: ["Segurança", "Silêncio e tranquilidade", "Perto da escola", "Perto do trabalho", "Restaurantes e cafés perto", "Shopping perto", "Parques e áreas verdes", "Condomínio fechado", "Academia perto", "Vida noturna", "Comunidade brasileira perto", "Igreja / templo perto", "Hospitais e clínicas perto", "Supermercado perto"] },
        { id: "fim_semana", rot: "Como a família costuma passar o fim de semana?", tipo: "varias", ops: ["Em casa / churrasco", "Clube", "Parques e ao ar livre", "Shopping e cinema", "Restaurantes", "Igreja", "Esportes", "Viagens curtas", "Eventos culturais"] },
        { id: "religiao", rot: "Religião (opcional)", tipo: "texto", ajuda: "Só para indicar igrejas, templos ou escolas compatíveis." },
        { id: "alimentacao", rot: "Alimentação especial na família", tipo: "varias", ops: ["Nenhuma", "Vegetariana", "Vegana", "Sem glúten (celíacos)", "Sem lactose", "Kosher", "Halal", "Alergias"] },
        { id: "saude", rot: "Alguém precisa de acompanhamento médico regular? (opcional)", tipo: "area", ajuda: "Ex.: pediatra, endocrinologista, fisioterapia. Usamos só para indicar clínicas perto de casa." },
        { id: "rede_maes", rot: "Gostaria de entrar numa rede de apoio de mães / pais que também se mudaram?", tipo: "uma", ops: ["Sim, muito", "Talvez", "Não"] },
        { id: "atividades_adultos", rot: "Atividades para os adultos", tipo: "varias", ops: ["Academia", "Pilates / yoga", "Corrida", "Tênis / padel", "Golfe", "Natação", "Aulas de espanhol", "Grupos de leitura", "Voluntariado", "Networking de negócios", "Cursos de culinária"] }
      ] },
    { id: "casa", titulo: "A casa ideal",
      campos: [
        { id: "alugar_comprar", rot: "Alugar ou comprar?", tipo: "uma", obrig: true, ops: ["Alugar", "Comprar", "Alugar primeiro e comprar depois", "Ainda não sabemos"] },
        { id: "tipo_casa", rot: "Tipo de imóvel", tipo: "varias", obrig: true, ops: ["Apartamento", "Casa de rua", "Casa em condomínio fechado", "Dúplex / sobrado", "Tanto faz"] },
        { id: "quartos", rot: "Quartos", tipo: "escolha", obrig: true, ops: ["1", "2", "3", "4", "5 ou mais"] },
        { id: "banheiros", rot: "Banheiros", tipo: "escolha", ops: ["1", "2", "3", "4 ou mais"] },
        { id: "vagas", rot: "Vagas de garagem", tipo: "escolha", ops: ["0", "1", "2", "3 ou mais"] },
        { id: "itens_casa", rot: "Precisa ter", tipo: "varias", ops: ["Suíte", "Escritório / home office", "Quintal ou jardim", "Piscina", "Churrasqueira (quincho)", "Área de lazer no prédio", "Dependência de serviço", "Mobiliado", "Aceita pets", "Gerador / energia de reserva", "Ar-condicionado em todos os quartos"] },
        { id: "m2", rot: "Tamanho mínimo (m²)", tipo: "numero", min: 0, max: 5000 },
        { id: "entrada", rot: "Quando precisam da casa?", tipo: "mes" },
        { id: "casa_obs", rot: "Algo mais sobre a casa?", tipo: "area" }
      ] },
    { id: "orcamento", titulo: "Orçamento", intro: "Valores aproximados por mês. Escolha a moeda em que vocês pensam.",
      campos: [
        { id: "moeda", rot: "Moeda", tipo: "uma", obrig: true, ops: ["Dólar (US$)", "Guarani (Gs.)", "Real (R$)"] },
        { id: "orc_aluguel", rot: "Aluguel por mês (até)", tipo: "numero", min: 0, se: ["alugar_comprar", "!Comprar"] },
        { id: "orc_compra", rot: "Valor para comprar o imóvel (até)", tipo: "numero", min: 0, se: ["alugar_comprar", "Comprar|Alugar primeiro e comprar depois"] },
        { id: "orc_escola", rot: "Colégio, por filho, por mês (até)", tipo: "numero", min: 0, se: ["qtd_filhos", "!0"] },
        { id: "orc_atividades", rot: "Atividades extras dos filhos, total por mês (até)", tipo: "numero", min: 0, se: ["qtd_filhos", "!0"] },
        { id: "orc_total", rot: "Custo de vida total da família por mês (até)", tipo: "numero", min: 0 },
        { id: "orc_obs", rot: "Observações sobre orçamento", tipo: "area" }
      ] },
    { id: "ajuda", titulo: "Como podemos ajudar",
      campos: [
        { id: "servicos", rot: "Em que vocês querem nossa ajuda?", tipo: "varias", obrig: true, ops: ["Escolher o bairro", "Encontrar e visitar casas", "Escolher colégio e matrícula", "Atividades dos filhos", "Rede de mães / pais", "Clubes", "Academias", "Plano de saúde, pediatra e médicos", "Abrir conta no banco", "Comprar ou importar carro", "Contratar empregada / babá", "Aulas de espanhol para adultos", "Mudança internacional de móveis", "Trazer os pets", "Documentação (indicamos parceiros)", "Tour de reconhecimento antes de mudar"] },
        { id: "como_conheceu", rot: "Como nos conheceu?", tipo: "uma", ops: ["Instagram", "WhatsApp / indicação", "Google", "Outro"] },
        { id: "obs", rot: "Alguma coisa que não perguntamos e é importante para vocês?", tipo: "area" },
        { id: "consentimento", rot: "Autorizo o uso destas informações apenas para planejar a mudança da minha família.", tipo: "varias", obrig: true, ops: ["Sim, autorizo"] }
      ] }
  ];
  window.FORM_ETAPAS = ETAPAS;                       // usado pela página perguntas.html
  if (!document.getElementById("formulario")) return;

  var dados = carregar();
  var etapa = Math.min(dados.__etapa || 0, ETAPAS.length);   // ETAPAS.length = tela de resumo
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
    var v = String(dados[(pref || "") + c.se[0]] !== undefined ? dados[(pref || "") + c.se[0]] : dados[c.se[0]] || "");
    var regra = c.se[1], neg = regra[0] === "!";
    var ok = regra.replace("!", "").split("|").indexOf(v) >= 0;
    return neg ? (v !== "" && !ok) : ok;
  }

  function camposDaEtapa(e) {
    var lista = e.campos.map(function (c) { return { c: c, chave: c.id }; });
    if (e.repetir) {
      var n = parseInt(dados[e.repetir.por] || "0", 10);
      for (var i = 1; i <= n; i++) e.repetir.campos.forEach(function (c) {
        lista.push({ c: c, chave: e.repetir.prefixo + i + "_" + c.id, grupo: i });
      });
    }
    return lista;
  }

  function htmlCampo(c, chave) {
    var v = dados[chave], id = "c_" + chave;
    var rot = esc(c.rot) + (c.obrig ? "" : (c.tipo === "varias" || c.tipo === "escala" ? "" : ' <span class="opc">(opcional)</span>'));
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
      h += '<div class="rot">' + rot + (c.tipo === "varias" && !c.obrig ? ' <span class="opc">(marque quantas quiser)</span>' : "") + "</div>" + ajuda +
        '<div class="marcas">' + c.ops.map(function (o) {
          return '<label><input type="' + tp + '" name="' + chave + '" data-k="' + chave + '" value="' + esc(o) + '"' + (sel.indexOf(o) >= 0 ? " checked" : "") + ">" + esc(o) + "</label>";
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
    var total = ETAPAS.length;
    var barra = '<div class="progresso">' + ETAPAS.map(function (_, i) { return "<i class=\"" + (i < etapa ? "feito" : i === etapa ? "atual" : "") + "\"></i>"; }).join("") + "</div>";
    if (etapa >= total) return desenharResumo(barra);
    var e = ETAPAS[etapa];
    var h = barra + '<div class="etapa-nome">Etapa ' + (etapa + 1) + " de " + total + "</div>" +
      '<section class="etapa"><h2>' + esc(e.titulo) + "</h2>" + (e.intro ? '<p class="intro">' + esc(e.intro) + "</p>" : "");
    var grupoAtual = 0;
    camposDaEtapa(e).forEach(function (x) {
      if (x.grupo && x.grupo !== grupoAtual) {
        if (grupoAtual) h += "</div>";
        grupoAtual = x.grupo;
        h += '<div class="filho"><h3>' + esc(e.repetir.nome) + " " + x.grupo + "</h3>";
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
        ler(el);
        salvar();
        // perguntas que mostram/escondem outras: redesenha mantendo a posição
        var muda = ETAPAS[etapa].campos.some(function (c) { return c.se && c.se[0] === el.dataset.k; }) ||
          (ETAPAS[etapa].repetir && ETAPAS[etapa].repetir.por === el.dataset.k);
        if (muda) { var y = scrollY; desenhar(); scrollTo(0, y); }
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
    var ok = true, primeiro = null, e = ETAPAS[etapa];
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
    ETAPAS.forEach(function (e) {
      var b = { titulo: e.titulo, linhas: [] }, grupo = 0;
      camposDaEtapa(e).forEach(function (x) {
        var pref = x.grupo ? e.repetir.prefixo + x.grupo + "_" : "";
        if (!visivel(x.c, pref) || x.c.id === "consentimento") return;
        if (x.grupo && x.grupo !== grupo) { grupo = x.grupo; b.linhas.push(["—", e.repetir.nome + " " + grupo]); }
        var t = fmt(x.c, dados[x.chave]);
        if (t) b.linhas.push([x.c.rot, t]);
      });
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
    var semZap = !C.whatsapp, semMail = !C.email;
    h += '<div class="envio">' +
      '<button class="botao verde" id="env-zap" type="button"' + (semZap ? " disabled title=\"WhatsApp da consultoria ainda não configurado\"" : "") + ">Enviar por WhatsApp</button>" +
      '<button class="botao" id="env-mail" type="button"' + (semMail ? " disabled title=\"E-mail da consultoria ainda não configurado\"" : "") + ">Enviar por e-mail</button>" +
      '<button class="botao sec" id="pdf" type="button">Baixar PDF / imprimir</button></div>' +
      '<div class="status" id="status"></div>' +
      '<div class="nav-form"><button class="botao sec" type="button" id="voltar">← Voltar e corrigir</button>' +
      '<button class="botao sec" type="button" id="limpar">Apagar e começar de novo</button></div></section>';
    raiz.innerHTML = h;
    document.getElementById("voltar").onclick = function () { etapa = ETAPAS.length - 1; salvar(); desenhar(); scrollTo(0, 0); };
    document.getElementById("limpar").onclick = function () {
      if (confirm("Apagar todas as respostas deste aparelho?")) { localStorage.removeItem(CHAVE); dados = {}; etapa = 0; desenhar(); scrollTo(0, 0); }
    };
    document.getElementById("pdf").onclick = function () { print(); };
    document.getElementById("env-zap").onclick = function () {
      window.open("https://wa.me/" + C.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(texto()), "_blank");
      status("ok", "Abrimos o WhatsApp com as respostas. Só falta tocar em enviar lá.");
    };
    document.getElementById("env-mail").onclick = function () {
      var bt = this; bt.disabled = true; status("", "Enviando…");
      var corpo = { _subject: "Formulário da família — " + (dados.nome || ""), _template: "box", _replyto: dados.email || "", _captcha: "false" };
      blocos().forEach(function (b) {
        var grupo = "";
        b.linhas.forEach(function (l) {
          if (l[0] === "—") { grupo = l[1] + " · "; return; }
          corpo[b.titulo + " · " + grupo + l[0]] = l[1];
        });
      });
      fetch("https://formsubmit.co/ajax/" + encodeURIComponent(C.email), {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(corpo)
      }).then(function (r) { return r.json(); }).then(function (r) {
        if (String(r.success) === "true") status("ok", "Recebemos suas respostas! Vamos falar com você em breve.");
        else { status("ruim", "Não deu para enviar por e-mail agora. Tente pelo WhatsApp ou baixe o PDF."); bt.disabled = false; }
      }).catch(function () { status("ruim", "Sem conexão. Tente de novo, use o WhatsApp ou baixe o PDF."); bt.disabled = false; });
    };
  }

  function status(cls, msg) { var s = document.getElementById("status"); s.className = "status " + cls; s.textContent = msg; }

  desenhar();
})();
