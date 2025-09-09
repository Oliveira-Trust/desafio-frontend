import { ChevronLeft, ChevronRight } from "./Icons";

export default function Pagination({ page, limit, total, onPage }: { page:number; limit:number; total:number; onPage:(p:number)=>void }) {
  const pages = Math.max(1, Math.ceil(total / limit));

  function goto(n:number){
    const clamped = Math.max(1, Math.min(n, pages));
    if (clamped !== page) onPage(clamped);
  }

  const items:number[] = [];
  if (pages <= 7) {
    for (let i=1;i<=pages;i++) items.push(i);
  } else {
    items.push(1);
    const start = Math.max(2, page - 1);
    const end = Math.min(pages - 1, page + 1);
    if (start > 2) items.push(-1);
    for (let i=start; i<=end; i++) items.push(i);
    if (end < pages - 1) items.push(-2);
    items.push(pages);
  }

  return (
    <div className="flex items-center gap-2">
      <button type="button" className="icon-btn" disabled={page<=1} onClick={()=>goto(page-1)}><ChevronLeft/></button>
      {items.map((n, idx)=>{
        if (n < 0) return <span key={`e${idx}`} className="px-2">…</span>;
        const active = page===n;
        return (
          <button
            key={n}
            type="button"
            className={`badge-page ${active? "badge-page-active":"badge-page-idle"}`}
            onClick={()=>goto(n)}
          >
            {n}
          </button>
        );
      })}
      <button type="button" className="icon-btn" disabled={page>=pages} onClick={()=>goto(page+1)}><ChevronRight/></button>
    </div>
  );
}
