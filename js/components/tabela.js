export function renderizarTabela(dados) {
  const container = document.getElementById('container-tabela');
  let html = `<table border="1" style="width:100%; color: white; border-collapse: collapse;">
              <thead><tr><th>Cliente</th><th>Valor BRL</th><th>Status</th></tr></thead><tbody>`;
  dados.forEach(item => {
      html += `<tr>
          <td>${item.CLIENTE}</td>
          <td>R$ ${item.VALOR_BRL}</td>
          <td>${item.STATUS}</td>
      </tr>`;
  });
  html += '</tbody></table>';
  container.innerHTML = html;
}