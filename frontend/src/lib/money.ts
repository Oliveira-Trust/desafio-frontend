export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 }).format(value || 0);
}
export function parseBRL(input: string): number {
  const digits = input.replace(/[^0-9]/g, '');
  if (!digits) return 0;
  const cents = parseInt(digits, 10);
  return cents / 100;
}
