import fs from 'fs/promises';

// Função interna para extrair links com RegEx
function extrairLinks(texto) {
  const regex = /(https?:\/\/[^\s]+)/g;
  const encontrados = texto.match(regex);
  return encontrados ? encontrados : []; // evita null
}

// Função principal exportada
export async function pegarLinks(caminho) {
  try {
    // Se for URL direta, não tenta ler arquivo
    if (caminho.startsWith('http')) {
      return [caminho];
    }

    const texto = await fs.readFile(caminho, 'utf-8');
    return extrairLinks(texto);

  } catch (erro) {
    throw new Error("Erro ao ler arquivo ou caminho inválido");
  }
}