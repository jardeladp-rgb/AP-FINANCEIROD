import { buscarDados } from './services/api.js';
import { calcularKpis } from './services/financeiro.js';
import { renderizarTabela } from './components/tabela.js';

async function init() {
    const dados = await buscarDados();
    if (dados.length > 0) {
        const kpis = calcularKpis(dados);
        
        // Atualiza os cards do Dashboard
        document.getElementById('vendas-brl').innerText = `R$ ${kpis.totalVendasBRL.toLocaleString()}`;
        document.getElementById('vendas-usd').innerText = `$ ${kpis.totalVendasUSD.toFixed(2)}`;
        document.getElementById('comissao-pendente').innerText = `R$ ${kpis.comissaoPendente.toLocaleString()}`;
        
        renderizarTabela(dados);
        
        document.getElementById('btn-relatorio').onclick = () => emitirRelatorio(dados);
    }
}

function emitirRelatorio(dados) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.text('RELATÓRIO FINANCEIRO', 10, 10);
    dados.forEach((item, i) => {
        doc.text(`${item.CLIENTE}: R$ ${item.VALOR_BRL}`, 10, 20 + (i * 10));
    });
    doc.save('financeiro.pdf');
}

init();