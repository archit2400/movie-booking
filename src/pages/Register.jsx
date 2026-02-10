import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleRegister = () => {
    if (!user.name || !user.email || !user.password) {
      alert("Please fill all fields");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if email already exists
    const exists = users.find((u) => u.email === user.email);
    if (exists) {
      alert("User already registered with this email");
      return;
    }

    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful!");
    navigate("/");
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-900">
      <div className="bg-gray-800 p-10 rounded-2xl w-96 shadow-2xl">
        <h1 className="text-3xl font-bold text-center text-green-500 mb-6">
          🎬 Movie Booking Register
        </h1>

        <label className="block mb-1 text-sm">Name</label>
        <input
          type="text"
          className="w-full p-3 mb-4 rounded bg-white text-black outline-none"
          placeholder="Enter your name"
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />

        <label className="block mb-1 text-sm">Email</label>
        <input
          type="email"
          className="w-full p-3 mb-4 rounded bg-white text-black outline-none"
          placeholder="Enter your email"
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />

        <label className="block mb-1 text-sm">Password</label>
        <input
          type="password"
          className="w-full p-3 mb-6 rounded bg-white text-black outline-none"
          placeholder="Enter your password"
          onChange={(e) => setUser({ ...user, password: e.target.value })}
        />

        <button
          onClick={handleRegister}
          className="w-full bg-green-600 hover:bg-green-700 p-3 rounded font-semibold transition"
        >
          Register
        </button>

        <p className="mt-4 text-center text-sm">
          Already have an account?{" "}
          <Link to="/" className="text-green-400 underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
