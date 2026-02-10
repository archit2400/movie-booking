import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function Confirm() {
  const { state } = useLocation();
  const [ticketId, setTicketId] = useState("");

  useEffect(() => {
    
    const id = "TKT" + Math.floor(Math.random() * 1000000);
    setTicketId(id);

    const booking = {
      ticketId: id,
      user: JSON.parse(localStorage.getItem("currentUser")),
      movie: state.movie.Title,
      hall: state.hall.name,
      date: state.date,
      time: state.time
    };

    const all = JSON.parse(localStorage.getItem("bookings")) || [];
    all.push(booking);
    localStorage.setItem("bookings", JSON.stringify(all));
  }, []);

  return (
    <>
      <Navbar />

      <div className="flex justify-center items-center h-[80vh]">
        <div className="bg-gray-800 p-8 rounded-lg shadow-lg text-center w-96">
          <h1 className="text-2xl font-bold text-green-400 mb-4">
            ✅ Ticket Booked Successfully
          </h1>

          <p className="mb-2"><strong>Ticket ID:</strong> {ticketId}</p>
          <p className="mb-2"><strong>Movie:</strong> {state.movie.Title}</p>
          <p className="mb-2"><strong>Cinema:</strong> {state.hall.name}</p>
          <p className="mb-2"><strong>Date:</strong> {state.date}</p>
          <p className="mb-2"><strong>Time:</strong> {state.time}</p>
        </div>
      </div>
    </>
  );
}
