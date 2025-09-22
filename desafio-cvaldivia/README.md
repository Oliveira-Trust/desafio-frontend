 
 # Desafio Frontend
 
 A modern React + TypeScript frontend project for user management, featuring modular architecture, API integration, and local mock data for development.
 
 ## Table of Contents
 - [Setup](#setup)
 - [Usage](#usage)
 - [Architecture](#architecture)
 - [Testing](#testing)
 - [Project Structure](#project-structure)
 - [Tech Stack](#tech-stack)
 
 ## Setup
 
 1. **Clone the repository:**
   ```sh
   git clone <your-repo-url>
   cd desafio-cvaldivia
   ```
 2. **Install dependencies:**
   ```sh
   npm install
   ```
 3. **Start the mock API server:**
   ```sh
   npm run api
   # or use json-server directly if configured
   ```
 4. **Start the development server:**
   ```sh
   npm run dev
   ```
 
 ## Usage
 
 - Access the app at `http://localhost:5173` (default Vite port).
 - Use the dashboard to view, add, edit, and delete users.
 - The app interacts with a local mock API (`/api/db.json`).
 - All changes are reflected in the UI and persisted in the mock database.
 
 ## Architecture
 
 - **Components:** Reusable UI elements in `src/components`. Modals are grouped under `src/components/Modal`.
 - **Pages:** Main views in `src/pages` (e.g., `Dashboard`).
 - **Hooks:** Custom React hooks in `src/hooks` (e.g., `useForm`).
 - **Services:** API logic in `src/services` (e.g., `users.ts`).
 - **Types:** TypeScript type definitions in `src/types`.
 - **Styles:** Global and component styles in `src/styles`.
 - **Tests:** Unit and integration tests in `src/tests`.
 - **API:** Local mock data and routes in `api/db.json` and `api/routes.json`.
 
 ### Data Flow
 - UI events trigger state changes and API calls via service functions.
 - State is managed locally in components/pages (e.g., `Dashboard`).
 - Modals receive props for data and callbacks for actions.
 - After CRUD operations, the UI state is updated and the table re-renders.
 
 ## Testing
 
 - Tests are located in `src/tests` and organized by feature/component.
 - Run tests with:
  ```sh
  npm run test
  ```
 
 ## Project Structure
 
 ```
 ├── api/                # Mock API data and routes
 ├── public/             # Static assets
 ├── src/
 │   ├── assets/         # SVGs and images
 │   ├── components/     # UI components
 │   ├── hooks/          # Custom hooks
 │   ├── pages/          # Main views
 │   ├── services/       # API logic
 │   ├── styles/         # CSS
 │   ├── tests/          # Unit/integration tests
 │   └── types/          # TypeScript types
 ├── Dockerfile          # Container setup (if used)
 ├── package.json        # Project metadata and scripts
 ├── vite.config.ts      # Vite configuration
 └── README.md           # Project documentation
 ```
 
 ## Tech Stack
 - React
 - TypeScript
 - Vite
 - CSS
 - json-server (for mock API)
 - Tailwind CSS
 - Docker
 
 ---

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
