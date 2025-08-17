import Header from "../components/Header";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";

const Dashboard = () => {
  return (
    <main className="dashboard">
      <Navbar />
      <div className="content">
        <Header />
        <SearchBar />
      </div>
    </main>
  )
}

export default Dashboard;