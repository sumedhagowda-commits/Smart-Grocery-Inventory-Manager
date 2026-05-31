import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <h2>
          Smart Grocery Manager
        </h2>

        <Link
          to="/inventory"
          className="btn btn-primary mt-3"
        >
          Open Inventory
        </Link>

      </div>
    </>
  );
}

export default Dashboard;