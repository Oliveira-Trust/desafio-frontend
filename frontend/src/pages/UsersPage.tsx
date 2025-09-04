import { useEffect, useState } from "react";
import { useUsers } from "../hooks/useUsers";
import HeaderBar from "../components/HeaderBar";
import TopActions from "../components/TopActions";
import Filters from "../components/Filters";
import Table from "../components/Table";
import Pagination from "../components/Pagination";
import WalletModal from "../components/WalletModal";
import UserModal from "../components/UserModal";
import ConfirmDialog from "../components/ConfirmDialog";
import { useUI } from "../store/ui";

export default function UsersPage() {
  const [page, setPage] = useState(1);
  const [version, setVersion] = useState(0);
  const { filters, setFilters } = useUI();
  const limit = 10;
  const { data, total, refetch } = useUsers({ page, limit, filters, version });

  useEffect(() => {
    const h = () => setVersion(v => v + 1);
    window.addEventListener("data-changed", h);
    return () => window.removeEventListener("data-changed", h);
  }, []);

  useEffect(() => { refetch(); }, [page, filters]);

  return (
    <div className="min-h-screen">
      <HeaderBar />
      <main className="max-w-6xl mx-auto p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">BTC Carteiras</h1>
          <TopActions />
        </div>

        <Filters onSearch={(f)=>{ setFilters(f); setPage(1); }} />

        <div className="my-4">
          <Table users={data} onChanged={()=>refetch()} />
        </div>

        <div className="my-3">
          <Pagination page={page} limit={limit} total={total} onPage={setPage} />
        </div>
      </main>

      <WalletModal />
      <UserModal />
      <ConfirmDialog />
    </div>
  );
}
