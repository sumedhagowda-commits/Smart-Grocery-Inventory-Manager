import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  const changeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post(
        "/auth/login",
        formData
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      navigate("/dashboard");

    } catch (error) {
      alert(
        error.response.data.message
      );
    }
  };

  return (
    <div className="container mt-5">

      <div className="card p-4">

        <h2>Login</h2>

        <form
          onSubmit={submitHandler}
        >

          <input
            className="form-control my-2"
            type="email"
            name="email"
            placeholder="Email"
            onChange={changeHandler}
          />

          <input
            className="form-control my-2"
            type="password"
            name="password"
            placeholder="Password"
            onChange={changeHandler}
          />

          <button
            className="btn btn-primary w-100"
          >
            Login
          </button>

        </form>

        <Link
          to="/register"
          className="mt-3"
        >
          Create Account
        </Link>

      </div>
    </div>
  );
}

export default Login;