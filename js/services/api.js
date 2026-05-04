// js/services/api.js

export async function buscarDados() {
  // AQUI você cola a URL que copiou no Google após clicar em "Implantar"
  const URL_GAS = 'https://script.google.com/macros/s/AKfycbyJdYB4P_B1KRQ6v-Tne2Uwxl2yfTJkckWMvJBfFaQ12mE8abTjd9F0KmeMLoy9YMjqbw/exec';

  try {
    const response = await fetch(URL_GAS);
    if (!response.ok) throw new Error('Falha na conexão');
    const dados = await response.json();
    return dados;
  } catch (error) {
    console.error('Erro ao buscar dados do Google Sheets:', error);
    return [];
  }
}
