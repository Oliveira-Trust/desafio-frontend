export default function HeaderBar(){
  return (
    <header className="w-full bg-white border-b">
      <div className="max-w-6xl mx-auto h-16 flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded bg-red-600" />
          <span className="font-semibold tracking-wide">OLIVEIRA TRUST</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-300" />
          <div className="text-sm">
            <div className="font-medium">Otávio Oliveira</div>
          </div>
          <button className="icon-btn" title="Abrir em nova guia">↗</button>
        </div>
      </div>
    </header>
  );
}
