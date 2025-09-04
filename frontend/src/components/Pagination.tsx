import { ChevronLeft, ChevronRight } from "./Icons";
export default function Pagination({ page, limit, total, onPage }:{ page:number; limit:number; total:number; onPage:(p:number)=>void }) {
  const pages = Math.max(1, Math.ceil(total / limit));
  return (
    <div className="flex items-center justify-between text-sm text-text-muted">
      <span>{total} registro(s)</span>
      <div className="flex items-center gap-2">
        <button className="icon-btn border rounded" disabled={page<=1} onClick={()=>onPage(page-1)}><ChevronLeft/></button>
        {Array.from({length: pages}).slice(0,3).map((_,i)=>{
          const n = i+1;
          return (
            <button key={n}
              className={`badge-page ${page===n? "badge-page-active":"badge-page-idle"}`}
              onClick={()=>onPage(n)}>{n}</button>
          );
        })}
        <button className="icon-btn border rounded" disabled={page>=pages} onClick={()=>onPage(page+1)}><ChevronRight/></button>
      </div>
    </div>
  );
}
