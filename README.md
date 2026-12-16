# Estudos de TypeScript (Origamid)

Exercícios e pequenos projetos feitos durante o curso de TypeScript da [Origamid](https://www.origamid.com/). O código roda no navegador, sem framework: o TypeScript é compilado para módulos ES e carregado direto nas páginas HTML.

## Projetos

### Painel de transações

Página: `src/index.html` · Entrada: `src/pluginScript.ts`

Busca uma lista de transações na API da Origamid, converte os dados para um formato tipado e mostra:

- a soma, em reais, de todas as transações;
- a quantidade de transações por forma de pagamento e por status;
- o dia da semana com mais transações;
- a tabela com todas as transações.

### Slide

Página: `src/index-dom.html` · Entrada: `src/scriptDom.ts`

Slide de imagens e vídeos feito com classes. Tem botões de navegação, miniaturas, pausa ao pressionar os controles e avanço ao fim do vídeo. O slide ativo fica salvo no `localStorage`.

> As imagens e o vídeo usados na página (`src/assets/`) não estão no repositório. Para ver o slide completo, adicione `imagem_1.jpg`, `imagem_2.jpg`, `imagem_3.jpg` e `video.mp4` nessa pasta.

## Como executar

Você precisa de [Node.js](https://nodejs.org/) com npm e de um servidor HTTP local. O exemplo abaixo usa o do Python 3.

```bash
git clone https://github.com/pedro162/type_script_studies_origamid.git
cd type_script_studies_origamid
npm install
npx tsc
python3 -m http.server 8000
```

Depois, abra no navegador:

- Painel de transações: <http://localhost:8000/src/index.html>
- Slide: <http://localhost:8000/src/index-dom.html>

Inicie o servidor na raiz do projeto, porque as páginas carregam os scripts de `../dist/`. Abrir o HTML com dois cliques não funciona: o navegador bloqueia módulos ES em endereços `file://`.

### Durante o desenvolvimento

| Comando | O que faz |
| --- | --- |
| `npx tsc` | Compila `src/` para `dist/` |
| `npx tsc --watch` | Recompila a cada alteração |
| `npx tsc --noEmit` | Só verifica os tipos, sem gerar arquivos |

## Estrutura

```text
src/
├── index.html              # Página do painel de transações
├── index-dom.html          # Página do slide
├── style.css               # Estilos do slide
├── pluginScript.ts         # Entrada do painel
├── fetchData.ts            # Requisição genérica com tratamento de erro
├── normalizarTransacao.ts  # Converte a transação da API para o formato interno
├── modedaParaNumero.ts     # "1.200,50" → 1200.5
├── stringToDate.ts         # "DD/MM/AAAA HH:MM" → Date
├── countBy.ts              # Conta as ocorrências de cada item
├── Estatisticas.ts         # Calcula os totais do painel
├── scriptDom.ts            # Entrada do slide
├── Slide.ts                # Classe do slide
├── TimeOut.ts              # setTimeout com pausa e continuação
├── script.ts               # Exercícios avulsos
├── test.ts                 # Exercício: formulário salvo no localStorage
├── global.ts               # Exercício de exportação de constantes e tipos
├── pluginSlide.ts          # Exercício de módulos
└── types/global.d.ts       # Tipos globais
```

A pasta `dist/` é gerada pelo compilador e não deve ser editada.

## Conceitos praticados

| Conceito | Onde ver |
| --- | --- |
| Generics | `fetchData.ts`, `script.ts` |
| Type guards (`is`) | `Estatisticas.ts`, `test.ts`, `script.ts` |
| Union types e interfaces | `normalizarTransacao.ts` |
| `keyof`, `typeof`, tuplas, `Partial` e `Record` | `script.ts` |
| Classes e modificadores de acesso | `Slide.ts`, `TimeOut.ts`, `Estatisticas.ts` |
| Tipos globais (`declare global` e `.d.ts`) | `normalizarTransacao.ts`, `test.ts`, `types/global.d.ts` |
| Tipagem do DOM | `pluginScript.ts`, `Slide.ts` |

O `tsconfig.json` usa o modo `strict` e verificações extras, como `noUncheckedIndexedAccess` e `exactOptionalPropertyTypes`.
