import pluginSlide from "./pluginSlide.js";
import { URL_BASE } from "./global.js";
import fetchData from "./fetchData.js";
import normalizarTransacao from "./normalizarTransacao.js";
import Estatisticas from "./Estatisticas.js";
import type { CountList } from "./countBy.js";

const handleData = async () => {
  const data = await fetchData<TransacaoAPI[]>(
    "https://api.origamid.dev/json/transacoes.json?",
  );

  if (!data) {
    return;
  }

  const transacoes = data.map(normalizarTransacao);
  preencherTabela(transacoes);
  preencherEstatisticas(transacoes);
  console.log("Código continua");
};

function preencherLista(lista: CountList, seletor: string): void {
 const elemento = document.querySelector<HTMLElement>(seletor);
  
  if(elemento){
    Object.keys(lista).forEach((key) => {
      elemento.innerHTML += `<p>${key}: ${lista[key]}</p>`;
    });
  }
}
function preencherEstatisticas(transacoes: Transacao[]): void {
  const data = new Estatisticas(transacoes);
  console.log(data);
  preencherLista(data.pagamentos, "#pagamentos");
  preencherLista(data.status, "#status");

  const totalElement = document.querySelector<HTMLElement>("#total span");

  if (totalElement) {
    totalElement.innerText = data.total.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }


  const melhorDiaElement = document.querySelector<HTMLElement>("#melhor-dia span");

  if (melhorDiaElement) {
      melhorDiaElement.innerText = String(data.melhorDia ? data.melhorDia : "Nenhum dia com vendas");
  }
}

function preencherTabela(transacoes: Transacao[]): void {
  const table = document.querySelector("#transacoes tbody");

  if (!table) {
    return;
  }

  transacoes.forEach((item: Transacao) => {
    table.innerHTML += `
            <tr>
                <td>${item.nome}</td>
                <td>R$ ${item.email}</td>
                <td>${item.moeda}</td>
                <td>${item.pagamento}</td>
                <td>${item.status}</td>
            </tr>
        `;
  });
}

handleData();
