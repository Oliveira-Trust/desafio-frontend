export function qp(params: Record<string, string | number | undefined>) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== "") search.append(k, String(v));
  });
  const s = search.toString();
  return s ? `?${s}` : "";
}
