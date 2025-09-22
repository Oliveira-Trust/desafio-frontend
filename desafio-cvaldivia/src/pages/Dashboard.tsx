import React from 'react';
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import Table from "../components/Table";
import Footer from '../components/Footer';
import Pagination from '../components/Pagination';
import AddModal from '../components/Modal/AddModal';
import EditModal from '../components/Modal/EditModal';
import DeleteModal from '../components/Modal/DeleteModal';

import { userInterface, userPagination } from '../types/user';
import { SearchQuery } from '../types/search';
import { UsersService } from '../services/users';




const Dashboard = () => {
  const [users, setUsers] = React.useState<userPagination | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [activeModal, setActiveModal] = React.useState<'add' | 'edit' | 'delete' | null>(null);
  const [selectedUser, setSelectedUser] = React.useState<userInterface | null>(null)
  const [page, setPage] = React.useState<number>(1)
  const [submittedQuery, setSubmittedQuery] = React.useState<SearchQuery>({
    nome: '',
    sobrenome: '',
    email: ''
  });
  const items = users?.items || 0;
  const pages = users?.pages || 1;
  const tableRef = React.useRef<HTMLDivElement>(null);

  // Loads users from API
  React.useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);

      try {
        const data: userPagination = await UsersService.getUsers(submittedQuery, page);
        setUsers(data);
      } catch(error) {
        console.error('Error searching users', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [submittedQuery, page])

  // when page changes, scroll to table
  React.useEffect(() => {
    if(tableRef.current) {
      tableRef.current.scrollIntoView({ behavior: 'smooth'});
    }
  }, [page])

  
  { if (loading) return (<p>Carregando...</p>) }
  if (users) return (
    <>
      <main className="dashboard">
        <Navbar />
        <div className="content">
          <Header setActiveModal={setActiveModal} />
          <SearchBar setSubmittedQuery={setSubmittedQuery} />
          <div className="board" ref={tableRef}>
            { users && users.data ? <Table users={users.data} setActiveModal={setActiveModal} setSelectedUser={setSelectedUser} /> : <h2 className='text-center font-semibold'>Estamos com problemas técnicos. Por favor, voltar mais tarde.</h2> }
             <div className="w-full h-0.5 mt-8 mb-2 bg-table"></div>
             <Pagination totalPages={pages} currentPage={page} items={items} onPageChange={setPage} />
          </div>
          <Footer />
        </div>
      </main>

      <div className={activeModal !== null ? "modal-container" : ""}>
        
        <AddModal isOpen={activeModal === "add"} setActiveModal={setActiveModal} />

        <EditModal isOpen={activeModal === "edit"} setActiveModal={setActiveModal} selectedUser={selectedUser} />

        <DeleteModal isOpen={activeModal === "delete"} selectedUser={selectedUser} setActiveModal={setActiveModal} />
      
      </div>
    </>
  


  )
}

export default Dashboard;