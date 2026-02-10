import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    

    if(email==="@"){
        alert("Please Add @ ");
        return;

    }
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Invalid email format");
      return;
    }


    if (password.length < 4) {
      alert("Password must be at least 4 characters");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      navigate("/dashboard");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-900">
      <div className="bg-gray-800 p-10 rounded-2xl w-96 shadow-2xl">
        <h1 className="text-3xl font-bold text-center text-red-500 mb-6">
          🎬 Movie Booking Login
        </h1>

        <label className="block mb-1 text-sm">Email</label>
        <input
          type="email"
          className="w-full p-3 mb-4 rounded bg-white text-black outline-none"
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <label className="block mb-1 text-sm">Password</label>
        <input
          type="password"
          className="w-full p-3 mb-2 rounded bg-white text-black outline-none"
          placeholder="Enter your password"
          onChange={(e) => setPassword(e.target.value)}
        />

    
        {error && (
          <p className="text-red-400 text-sm mb-3 text-center">{error}</p>
        )}

        <button
          onClick={handleLogin}
          className="w-full bg-red-600 hover:bg-red-700 p-3 rounded font-semibold transition"
        >
          Login
        </button>

        <p className="mt-4 text-center text-sm">
          New user?{" "}
          <Link to="/register" className="text-red-400 underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}
