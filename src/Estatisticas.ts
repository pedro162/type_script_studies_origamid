import countBy from "./countBy.js";

type TransacaoValor = Transacao & { valor: number };

function filtrarValor(transacao: Transacao): transacao is TransacaoValor {
  return transacao.valor !== null;
}

export default class Estatisticas {
  private transacoes: Transacao[];
  total: number;
  pagamentos: Record<string, number>;
  status: Record<string, number>;
  semana: Record<string, number>; 
  melhorDia;

  constructor(transacoes: Transacao[]) {
    this.transacoes = transacoes;
    this.total = this.setTotal();
    this.pagamentos = this.setPagamento();
    this.status = this.setStatus();
    this.semana = this.setSemana();
    this.melhorDia = this.setMelhorDia();
  }

  private setTotal() {
    return this.transacoes.filter(filtrarValor).reduce((acc, item) => {
      return acc + item.valor;
    }, 0);
  }

  private setPagamento(){

    const pagamentos = this.transacoes.map(({pagamento})=>pagamento);
    return countBy(pagamentos);
  }

  private setStatus(){
    const status = this.transacoes.map(({status})=>status);
    return countBy(status);
  }

  private setSemana() {
    return this.transacoes.map(({data})=>data)
    .reduce((acc, data) => {
      const dia = new Date(data).getDay();
      const diasDaSemana: string[] = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
      const diaNome:string = diasDaSemana[dia] || "Dia inválido";

      if (!acc[diaNome]) {
        acc[diaNome] = 0;
      }

      acc[diaNome]++;
      return acc;
    
    }, {} as Record<string, number>);
  }

  private setMelhorDia() {
    return Object.entries(this.semana).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
  }
}
