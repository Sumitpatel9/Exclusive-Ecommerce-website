import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import registerimg from "../assets/register.png";
import axios from "axios";

const RegisterPage = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");

    try {
      const response = await axios.post("http://localhost:5000/api/register", {
        name,
        email,
        password,
      });

      alert(response.data.message);

      navigate("/login");
    } catch (error) {
      console.error("Registration failed:", error);

      setError(
        error.response?.data?.message ||
          "Registration failed. Please try again.",
      );
    }
  };

  return (
    <section className="max-w-7xl mx-auto py-14">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Image */}
        <div>
          <img
            src={registerimg}
            alt="Register"
            className="w-full rounded-md object-cover"
          />
        </div>

        {/* Right Form */}
        <div className="max-w-md mx-auto w-full">
          <h1 className="text-4xl font-semibold mb-2">Create an account</h1>

          <p className="text-gray-500 mb-8">Enter your details below</p>

          <form onSubmit={handleRegister} className="space-y-6">
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border-b border-gray-300 outline-none py-2 focus:border-red-500"
              required
            />

            <input
              type="email"
              placeholder="Email or Phone Number"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-b border-gray-300 outline-none py-2 focus:border-red-500"
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-b border-gray-300 outline-none py-2 focus:border-red-500"
              required
            />

            <button
              type="submit"
              className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded transition cursor-pointer"
            >
              Create Account
            </button>
            {error && <p className="text-red-500 text-center mt-2">{error}</p>}

            <button
              type="button"
              onClick={() => alert("Not implemented yet!")}
              className="w-full border py-3 rounded flex items-center justify-center gap-3 hover:bg-gray-50 cursor-pointer"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="w-5"
              />
              Sign up with Google
            </button>

            <p className="text-center text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-black font-medium hover:underline cursor-pointer"
              >
                Log In
              </Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default RegisterPage;
