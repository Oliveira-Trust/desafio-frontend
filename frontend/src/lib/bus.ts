import type { User, Wallet } from '../types';
export type WalletOpenDetail = { user?: User; wallet?: Wallet };
export const WALLET_EVENT = 'open-wallet-modal';
export function openWalletModal(user?: User, wallet?: Wallet){
  const e = new CustomEvent(WALLET_EVENT, { detail: { user, wallet } as WalletOpenDetail });
  window.dispatchEvent(e);
}
export type DeleteOpenDetail = { userId: number, userName?: string };
export const DELETE_EVENT = 'open-delete-modal';
export function openDeleteModal(userId:number, userName?:string){
  const e = new CustomEvent(DELETE_EVENT, { detail: { userId, userName } as DeleteOpenDetail });
  window.dispatchEvent(e);
}
