import chalk from 'chalk';

export function traduzStatus(status) {

  // 200 → VERDE
  if (status === 200) {
    return chalk.green('200 - Site no ar e operante!');
  }

  // 400 / 404 → VERMELHO
  if (status === 400 || status === 404) {
    return chalk.red(`${status} - Página não encontrada.`);
  }

  // 500 → AMARELO
  if (status === 500) {
    return chalk.yellow('500 - Erro interno no servidor do site.');
  }

  // ERRO DE REDE / DNS → VERMELHO
  if (status === "erro") {
    return chalk.red('erro - Domínio inexistente ou erro de rede.');
  }

  // QUALQUER OUTRO STATUS
  return chalk.gray(`${status} - Status desconhecido.`);
}