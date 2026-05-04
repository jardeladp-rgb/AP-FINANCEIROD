export function calcularKpis(dados) {
    const ptaxFixa = 5.15; // Valor de exemplo para conversão
    return dados.reduce((acc, item) => {
        const valorBRL = parseFloat(item.VALOR_BRL) || 0;
        acc.totalVendasBRL += valorBRL;
        acc.totalVendasUSD += (valorBRL / ptaxFixa);
        if (item.STATUS === "Pendente") {
            acc.comissaoPendente += (valorBRL * (parseFloat(item.COMISSAO_PERC) || 0));
        }
        return acc;
    }, { totalVendasBRL: 0, totalVendasUSD: 0, comissaoPendente: 0 });
}