import React from 'react';
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import Table from "../components/Table";
import Pagination from '../components/Pagination';
import { userPagination } from '../types/user';
import { UsersService } from '../services/users';


const Dashboard = () => {
  const [users, setUsers] = React.useState<userPagination | null>(null);
  const [loading, setLoading] = React.useState(true);
  const[page, setPage] = React.useState<number>(1);

  React.useEffect(() => {
    async function fetchAllUsers () {
      try {
        const data: userPagination = await UsersService.getUsers();
        setUsers(data);
      } catch(e) {
        console.error('Erro ao buscar usuarios', e);
      } finally {
        setLoading(false);
      }
    }

    fetchAllUsers();
  }, [])

  
  { if (loading) return (<p>Carregando...</p>) }
  return (
    <main className="dashboard">
      <Navbar />
      <div className="content">
        <Header />
        <SearchBar />
        { users && users.data ? <Table users={users.data} /> : null }  
        <Pagination first={page} last={users?.last} items={users?.items} onPageChange={setPage} />     
      </div>
    </main>
  )
}

export default Dashboard;