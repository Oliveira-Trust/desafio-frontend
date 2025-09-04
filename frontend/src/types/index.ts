export type Wallet = {
  id: string;
  label: string;
  asset: "BTC";
  amount: number;
  fiat: "BRL" | "USD" | "EUR";
  purchaseValue?: number;
};

export type BackendUser = {
  id: number;
  nome: string;
  sobrenome: string;
  email: string;
  valor_carteira: number;
  endereco_carteira?: string;
  data_nascimento?: string;
  data_abertura?: string;
  [k: string]: any;
};

export type User = BackendUser & { wallets?: Wallet[] };

export type Paginated<T> = { data: T[]; total: number; page: number; limit: number; };
