import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      name: "",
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
        "/auth/register",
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

        <h2>Register</h2>

        <form
          onSubmit={submitHandler}
        >

          <input
            className="form-control my-2"
            type="text"
            name="name"
            placeholder="Name"
            onChange={changeHandler}
          />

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
            className="btn btn-success w-100"
          >
            Register
          </button>

        </form>

        <Link
          to="/"
          className="mt-3"
        >
          Already have account?
        </Link>

      </div>
    </div>
  );
}

export default Register;