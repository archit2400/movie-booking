import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  return (
    <div className="bg-black text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h1
        onClick={() => navigate("/dashboard")}
        className="text-2xl font-bold text-red-500 cursor-pointer"
      >
        MovieBooking 🎬
      </h1>

      <div className="flex items-center gap-4">
        <p className="text-sm">Hi, {user?.name}</p>
        <button
          onClick={handleLogout}
          className="bg-red-600 px-4 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
