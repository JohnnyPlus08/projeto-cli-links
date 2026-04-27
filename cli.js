import { pegarLinks } from './leitor.js';
import { validarLinks } from './httpValidacao.js';
import { traduzStatus } from './utils.js';

async function processaArquivo(caminho) {
  try {
    const links = await pegarLinks(caminho);

    console.log("\nLinks encontrados [");
    console.log(links.map(link => `'${link}'`).join(",\n"));
    console.log("]\n");

    const status = await validarLinks(links);

    console.log("Links Validados:\n");

    links.forEach((link, i) => {
      console.log(`${traduzStatus(status[i])} → ${link}`);
    });

  } catch (erro) {
    console.log("Erro:", erro.message);
  }
}

const caminho = process.argv[2];

if (!caminho) {
  console.log("Erro: informe um arquivo ou link.");
  console.log("Exemplo: node cli.js ./arquivos/texto.md validar");
} else {
  processaArquivo(caminho);
}