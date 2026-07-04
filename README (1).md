# Copa do Mundo 2022

Página simples sobre a Copa de 2022, feita com HTML + Tailwind CSS + Fetch API.

## Arquivos
- `index.html` — página e lógica (tudo em um arquivo)
- `dados.json` — dados do torneio (campeão, final, grupos)
- `server.js` — servidor local em Node.js (sem dependências)

## Como rodar
Precisa de um servidor local (o `fetch` não funciona abrindo o HTML direto):

```bash
node server.js
```

Depois acesse `http://localhost:8080`.

## Como funciona
- **Grid**: organiza os cards dos grupos (`grid grid-cols-4`)
- **Flexbox**: organiza o resumo da final lado a lado (`flex flex-wrap`)
- **Fetch API**: busca `dados.json` e preenche a página com `.innerHTML`
