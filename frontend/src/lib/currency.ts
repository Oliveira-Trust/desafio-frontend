export async function getBtcPrice(fiat:string): Promise<number> {
  const pair = `BTC-${fiat.toUpperCase()}`;
  const url = `https://economia.awesomeapi.com.br/json/last/${pair}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Falha ao buscar cotação");
  const json = await res.json();
  const key = `BTC${fiat.toUpperCase()}`;
  const price = Number(json[key]?.ask ?? json[key]?.bid);
  if (!price) throw new Error("Cotação inválida");
  return price;
}
export async function fiatToBtc(fiatValue:number, fiat:string){ const price = await getBtcPrice(fiat); return { price, amountBtc: fiatValue/price }; }
export function formatBTC(n:number){ return new Intl.NumberFormat('pt-BR',{minimumFractionDigits:5,maximumFractionDigits:5}).format(n); }
