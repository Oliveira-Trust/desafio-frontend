import Header from "../components/Header";
import Navbar from "../components/Navbar";

const Dashboard = () => {
  return (
    <main className="dashboard">
      <Navbar />
      <div className="content">
        <Header />
      </div>
    </main>
  )
}

export default Dashboard;