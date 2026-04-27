# 🔗 CLI Validador de Links

Projeto desenvolvido em Node.js para validação de links (URLs), retornando o status HTTP com mensagens amigáveis e coloridas no terminal.

---

## 📌 Objetivo

Criar uma ferramenta de linha de comando (CLI) que:

- Recebe um arquivo `.md/.txt` ou uma URL
- Extrai os links presentes
- Valida a conectividade dos links
- Retorna o status HTTP com mensagens claras
- Exibe resultados coloridos no terminal usando **chalk**

---

## 🛠️ Tecnologias utilizadas

- Node.js
- JavaScript (ES Modules)
- node-fetch
- chalk

---

## 📁 Estrutura do projeto

📦 projeto-cli-links
┣ 📂 arquivos
┃ ┗ 📄 texto.md
┣ 📄 cli.js
┣ 📄 leitor.js
┣ 📄 httpValidacao.js
┣ 📄 utils.js
┣ 📄 package.json
┗ 📄 README.md


---

## 🚀 Como executar o projeto

### 1. Instalar dependências

```bash
npm install

2. Executar validação

node cli.js ./arquivos/texto.md validar

Exemplo de entrada (texto.md)

https://developer.mozilla.org/pt-BR/docs/Web/API/FileList
https://httpbin.org/status/404
https://link-invalido-teste.com
https://httpbin.org/status/500

Saída esperada

200 - Site no ar e operante! → https://...
404 - Página não encontrada. → https://...
erro - Domínio inexistente ou erro de rede. → https://...
500 - Erro interno no servidor do site. → https://...

Tabela de Status

| Código    | Mensagem                            | Cor         |
| --------- | ----------------------------------- | ----------- |
| 200       | Site no ar e operante               | 🟢 Verde    |
| 400 / 404 | Página não encontrada               | 🔴 Vermelho |
| 500       | Erro interno no servidor            | 🟡 Amarelo  |
| erro      | Domínio inexistente ou erro de rede | 🔴 Vermelho |


Tratamento de erros

O sistema utiliza try/catch para evitar falhas e garantir mensagens amigáveis ao usuário.

👨‍💻 Autor

Desenvolvido por Johnny da Silva Franco de Lima

📌 Observações
Projeto acadêmico para prática de Node.js e manipulação de arquivos
Utiliza Expressões Regulares (RegEx) para extração de links