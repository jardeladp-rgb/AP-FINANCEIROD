import { buscarDados } from './services/api.js';
import { calcularKpis } from './services/financeiro.js';
import { renderizarTabela } from './components/tabela.js';

async function init() {
    try {
        console.log("Iniciando busca...");
        const dados = await buscarDados();
        
        if (dados && dados.length > 0) {
            const kpis = calcularKpis(dados);
            
            // Preenche os números no Dashboard
            document.getElementById('vendas-brl').innerText = `R$ ${kpis.totalVendasBRL.toLocaleString('pt-BR')}`;
            document.getElementById('vendas-usd').innerText = `$ ${kpis.totalVendasUSD.toFixed(2)}`;
            document.getElementById('comissao-pendente').innerText = `R$ ${kpis.comissaoPendente.toLocaleString('pt-BR')}`;
            
            // Desenha a tabela
            renderizarTabela(dados);
        } else {
            console.error("Nenhum dado encontrado na planilha.");
        }
    } catch (err) {
        console.error("Erro no App:", err);
    }
}

init();