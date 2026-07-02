import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import registerimg from "../assets/register.png";
import axios from "axios";

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post("http://localhost:5000/api/login", {
        email,
        password,
      });

      alert(response.data.message);

      navigate("/");
    } catch (error) {
      console.error(error);

      setError(
        error.response?.data?.message || "Login failed. Please try again.",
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
            alt="Login"
            className="w-full rounded-md object-cover"
          />
        </div>

        {/* Right Form */}
        <div className="max-w-md mx-auto w-full">
          <h1 className="text-4xl font-semibold mb-2">Login In To Exclusive</h1>

          <p className="text-gray-500 mb-8">Enter Your Details Below</p>

          <form onSubmit={handleLogin} className="space-y-6">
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
            <div className="flex justify-between items-center">
              <button
                type="submit"
                className="w-35.75 h-14 bg-red-500 hover:bg-red-600 text-white py-3 rounded transition cursor-pointer"
              >
                Log in
              </button>

              <p className="text-center text-gray-600">
                <Link
                  to="/forgot-pass"
                  className="text-red-500 font-medium hover:underline flex gap-1 cursor-pointer"
                >
                  Forgot Password?
                </Link>
              </p>
            </div>
            {error && <p className="text-red-500 text-center mt-2">{error}</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default LoginPage;
