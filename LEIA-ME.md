# Vida Nova Paraguai — consultoria de mudança de vida

Site estático (sem servidor, sem custo). Abra `index.html` no navegador ou publique no GitHub Pages.

## Páginas
- `formulario.html` — formulário da família (bloco curto + etapas conforme os serviços marcados), que guarda as respostas no aparelho. No fim, a família pode enviar por **WhatsApp**, por **e-mail** (serviço gratuito Web3Forms; a chave fica em `config.js` e o e-mail que recebe é o da conta web3forms.com) ou **baixar o PDF**.
- `bairros.html`, `colegios.html`, `cursos.html`, `academias.html`, `clubes.html`, `restaurantes.html` — o guia da cidade, com mapa.

## Onde editar
- `config.js`: nome da marca, WhatsApp e e-mail que recebem os formulários.
- `dados/guia.js`: todos os bairros, colégios, cursos, academias, clubes e restaurantes.
  Preço sem fonte = "a confirmar". Para cada preço, colocar a fonte e a data.
- Perguntas do formulário: lista `ETAPAS` no começo de `formulario.js`.

## Fontes
- Coordenadas e lista de lugares: OpenStreetMap (consulta de 03/12/2026).
- Fotos: Wikimedia Commons, com autor e licença em cada foto.
- Mensalidades: El Nacional (01/03/2026) e La Nación (14/02/2024, valores de 2023).
- Clubes: ABC Color (2017), mostrado só como referência antiga.
- Smart Fit: site oficial (03/12/2026).
