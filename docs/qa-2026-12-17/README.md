# Rehomologação de Finanças de Pais para Filhos

Candidata de 18/12/2026 sobre e0195f7. Aguardando revisão da Diretoria e aceite da cliente. Sem publicação.

## Instalação e auditoria

Node 22.23.4, npm 10.9.9. Antes e depois, `npm ci` e `npm run build` concluíram para as duas entradas. O `npm audit` passou de um pacote crítico (Vite 8.3.1) a zero vulnerabilidades com Vite 8.4.4, versão sugerida pelo registro. Compatível com Node ^20.19.0 ou >=22.12.0 e com o peer Vite ^8.0.0 de @vitejs/plugin-react 6.1.1.

- [GHSA-p4f5-76q4-ffq7](https://github.com/advisories/GHSA-p4f5-76q4-ffq7) afeta o servidor de desenvolvimento exposto à rede nas versões >=8.3.0 e <8.3.7. A correção nessa série começa em 8.3.7.
- O mesmo relatório listou GHSA-698v-4r3x-3vcv, GHSA-r825-w8mm-5pxw, GHSA-587h-7wmj-h5pm, GHSA-9jrq-w75r-8gcw, GHSA-rq7h-c2jc-7f22 e GHSA-vfpm-58rq-9qcg para 8.3.0 a 8.3.2 inclusive. Todos fora da versão instalada.

## Chromium com o build local

Em 1440 × 1000, 390 × 844 e 360 × 800, / e /livro.html responderam HTTP 200. Imagens decodificadas, título e descrição próprios, um H1 por página e hierarquia sem saltos. Sem estouro horizontal. Testes locais com movimento reduzido.

- Menu e retorno de livro.html para #livro com início da seção a menos de 1 px da borda inferior do cabeçalho de 100 ou 83 px.
- Três abas inteiras antes de interagir com elas. Clique, seta com retorno à primeira aba, Tab para a ação do painel, abertura e fechamento das FAQs e acesso à compra nas duas páginas.
- Nove links de WhatsApp na landing e dois no livro conferidos contra os assuntos em src/contact.js e o número 5585988221375. Sem envio. Repetir em aparelhos reais para validar toque, rolagem e abertura no aplicativo.
- [Instagram](https://www.instagram.com/financasdepaisparafilhos/), [formulário](https://forms.gle/rTJsLhUdG7zx3xBNA) e [livro na DSOP](https://www.lojadsop.com.br/loja/produto.php?loja=1025772&IdProd=791&iniSession=1&hash=689232482) configurados e abertos como visitante no desktop e nas duas larguras móveis, HTTP 200. O [Linktree indicado pelo Instagram](https://linktr.ee/financasdepaisparafilhos) confirma o formulário e o telefone. Sem cadastro ou compra.

## Capturas

| Largura | Evidências |
| --- | --- |
| 1440 | [Famílias](1440-familias.png) · [Empresas](1440-empresas.png) · [Escolas](1440-escolas.png) |
| 390 | [Abertura](390-abertura.png) · [Livro](390-livro.png) · [Biografia](390-sobre.png) |
| 360 | [Abertura](360-abertura.png) · [Livro](360-livro.png) · [Biografia](360-sobre.png) |

## Pendências

O [QA](https://chatgpt.com/space/page_a04116c6839c8191963926be10ff0f98) e a [OS](https://chatgpt.com/space/page_e1d06e551c88819194c424af84adb304) estavam acessíveis. A Library não retornou ALTERAÇÕES PÁGINA-1.pdf nem a imagem oficial da marca. Faltam validar o retrato, receber a capa avulsa, aplicar marca, textura branca e favicon e confirmar o canal oficial do YouTube. A abertura reutiliza a foto do lançamento.

O Executivo deve confirmar financasdepaisparafilhos.innoforge.tech (QA) ou maysafinancas.innoforge.tech (OS). Nenhum dos dois estava configurado no código. DNS, hospedagem e produção permanecem inalterados.
