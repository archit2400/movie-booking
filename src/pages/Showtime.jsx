import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Showtime() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const timings = ["10:00 AM", "1:00 PM", "4:00 PM", "6:00 PM", "9:30 PM"];
  const today = new Date().toISOString().split("T")[0];

  return (
    <>
      <Navbar />

      <div className="p-6">
        
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-red-400">
            {state.movie.Title}
          </h2>
          <p className="text-gray-300 text-lg">
            {state.hall.name} • {state.hall.location}
          </p>
          <p className="text-gray-400 mt-1">Date: {today}</p>
        </div>

        {/* Time Selection */}
        <h3 className="text-xl mb-4 font-semibold">Select Show Time</h3>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {timings.map((time, i) => (
            <button
              key={i}
              onClick={() =>
                navigate("/confirm", {
                  state: { ...state, time, date: today },
                })
              }
              className="bg-red-600 hover:bg-red-700 p-4 rounded-lg font-semibold text-lg shadow-md transition"
            >
              {time}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
