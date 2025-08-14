/// <reference types="vite/client" />

// extends object and adds new env

interface ImportMetaEnv {
  readonly VITE_AWESOME_API_KEY: string;
}