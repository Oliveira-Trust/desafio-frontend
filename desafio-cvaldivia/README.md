 
 # Desafio Frontend

 Projeto front end React + Typescript para gerencimanento de usuários apresentando arquitetura modular, integração de uma de API local para desenvolvimento. 

 Para acessar o app , clique [aqui](https://www.carla-valdivia.com.br).
 
 
 ## Índice
 - [Setup](#setup)
 - [Uso](#uso)
 - [Tech Stack](#tech-stack)
 - [Estrutura do Projeto](#estrutura-do-projeto)
 - [Arquitetura](#arquitetura)
 - [Testes](#testes)
 
 ## Setup
 
 1. **Clone o repositório:**
   ```sh
   git clone <your-repo-url>
   cd desafio-cvaldivia
   ```
 2. **Instale as dependências:**
   ```sh
   npm install
   ```
 4. **Inicie o servidor e a API local:**
   ```sh
   npm run dev
   ```

## Estrutura do Projeto

 ```
 ├── api/                # Dados da API e rotas
 ├── public/             # Static assets
 ├── src/
 │   ├── assets/         # SVGs e imagens
 │   ├── components/     # Componentes UI 
 │   ├── hooks/          # Hooks personalizados
 │   ├── pages/          # Páginas
 │   ├── services/       # Lógica API
 │   ├── styles/         # CSS
 │   ├── tests/          # Testes unitários
 │   └── types/          # Tipos TypeScript
 ├── Dockerfile          # Container
 ├── package.json        # Metadata e scripts do projeto
 ├── vite.config.ts      # Configuração Vite
 └── README.md           # Documentação do projeto
 ```
 ## Uso
 
 - Acesse o app na url 'http://localhost:5173' (endereço padrão do Vite).
 - Use o dashboard para visualizar, adicionar, editar e deletar usuários.
 - O app interage com a simulação local de uma API (`/api/db.json`).
 - Todas as modificações se refletem na UI e persistidas na base de ados simulada.

  ## Tech Stack
 - React
 - TypeScript
 - Vite
 - CSS
 - json-server (para criar um mock API)
 - Tailwind CSS
 - Docker

 Para este projeto que apresenta um dashboard inteno, optei pelo uso do Vite em detrimento do Next.js pelas seguintes razões técnicas: 

 1. **Natureza da aplicação:** Sendo um dashboard privado com autenticação, não há necessidade de SEO ou indexação, eliminando a principal vantagem do SSR/SSG do Next.js
 2. **Simplicidade de roteamento:** A aplicação possui navegação simples entre views, não justificando a complexidade do sistema de rotas baseado em arquivos do Next.js
 3. **Bundle size otimizado:** Para uma SPA pura, o Vite gera bundles mais enxutos.

 Seguindo práticas de produtos B2B enterprise, foquei na experiência desktop-first, onde ferramentas de gestão são tradicionalmente utilizadas e escolhi não implementar media queries: 

 1. **Contexto de uso:** Dashboards administrativos são utilizados em ambientes corporativos com estações de trabalho desktop/laptop, onde o gerenciamento de dados complexos requer telas maiores. 

 2. **UX otimizado:** Tabelas com múltiplas colunas, gráficos detalhados e formulários oferecem melhor experiência em resoluções maiores (1024px +). 

 3. **Complexidade vs. valor:** O esforço para adaptar interfaces densas de dados para mobile seria significativo, com baixo retorno considerando o uso real. 
 
 ---
 
 ## Arquitetura

 ### Arquitetura centralizada no Dashboard

 O componente `Dashboard` funciona como um hub central para gerenciamento de dados, concentrando todas as operações CRUD de usuários e carteiras (criação, edição e exclusão).

 Esta abordagem oferece diversos benefícios: 

 1. **Single Source of Truth:** O estado users no Dashboard garante que todos os componentes filhos trabalhem com a mesma versão dos dados, eliminandno inconsistências. 

 2. **Gerenciamento centralizado**: Todas as chamadas à mock API e atualizações de estado ficam em um local controlado, facilitando manutenção e debugging. 

 3. **Fluxo de dados unidirecional:** As props são passadas para baixo e os callbacks sobem, seguindo o padrão React recomendado. 

 4. **TDD facilitado:** Lógica de negócio concentrada permite testes unitários mais efetivos do componente principal.

 O objetivo principal para esta escolha era evitar prop drilling excessivo, manter a simplicidade sem introduzir complexidade desnecessária de gerenciadores de estado externos para um escopo pequeno. 
 
 - **Components:** Elementos UI reutilizáveis localizados em `src/components`. Modals estão agrupados em `src/components/Modal`, e Toasts estão agrupados em `src/components/Toast`.
 - **Pages:** Páginas principais localizadas em `src/pages` (ex:  `Dashboard`).
 - **Hooks:** Hooks personalizados localizados em `src/hooks` (e.g., `useForm`).
 - **Services:** Lógica de requisição de dados da API de usuários e da API de câmbio monetário está localizada em `src/services` (e.g., `users.ts`). 
 - **Types:** TypeScript type definitions in `src/types`.
 - **Styles:** Estilos globais e estilos de componentes em `src/styles`.
 - **Tests:** Testes unitários em `src/tests`.
 - **API:** Dados Locais e rotas personalizadas em `api/db.json` e `api/routes.json`.
 
 ### Data Flow

O componente Dashboard implementa um padrão de data flow top-down seguindo as melhoes práticas do React:

```
  UI events -> State Updates -> API Calls -> Component Re-render
```

- **State Management:** Estados são gerenciados centralmente no componente `Dashboard`, funcionando como single source of truth para dados de usuários e carteiras. 
- **Event Handling:** Interações do usuário (criar/editar/deletar) disparam callbacks que propagam até o componente pai via props. 
- **API Integration:** Operações assíncronas são executadas através de funções de serviço dedicadas, mantendo separação de responsabilidades. 
- **UI Synchronization:** Após cada operação CRUD bem-sucedida, o estado local é atualizado, provocando re-render automático da interface. 
- **Modal Communication:** Componentes modais recebem dados via props e comunicam ações através de callback functions, mantendo acoplamento baixo. 
 
 ## Testes
 
 - Tests are located in `src/tests` and organized by feature/component.
 - Run tests with:
  ```sh
  npm run test
  ```

