import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logoutHandler = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <Link
        to="/dashboard"
        className="navbar-brand"
      >
        Grocery Manager
      </Link>

      <button
        className="btn btn-danger"
        onClick={logoutHandler}
      >
        Logout
      </button>
    </nav>
  );
}

export default Navbar;