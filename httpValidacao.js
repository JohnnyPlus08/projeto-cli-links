import fetch from 'node-fetch';

export async function validarLinks(listaLinks) {
  const resultados = await Promise.all(
    listaLinks.map(async (url) => {
      try {
        const res = await fetch(url);
        return res.status;
      } catch (erro) {
        return "erro";
      }
    })
  );

  return resultados;
}