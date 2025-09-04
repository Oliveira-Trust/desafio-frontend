# Frontend — BTC Carteiras (Figma-like UI)

## API (na raiz do seu repo original)
```bash
npx json-server api/data.json --port 3004
```

## Frontend
```bash
cd frontend
npm i
npm run dev
```
- UI alinhada ao protótipo: header, filtro (Nome/Sobrenome/Email), botão **Adicionar Carteira**, card **Carteiras** com **Exportar CSV**, tabela (Nome/Sobrenome/Email/Bitcoin), ações (editar/deletar) e paginação.
- **Editar (modal)** atualiza nome/sobrenome/email/valor_carteira do usuário.
- **Adicionar Carteira (modal)** permite escolher usuário (se abrir pelo topo) e faz conversão BTC⇄FIAT via AwesomeAPI.
