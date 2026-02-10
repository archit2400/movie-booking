import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Halls() {
  const { state: movie } = useLocation();
  const navigate = useNavigate();

  
  const halls = [
    {
      name: "PVR MBD Neopolis Mall",
      location: "Jalandhar",
      address: "MBD Neopolis Mall, GT Road"
    },
    {
      name: "INOX Viva Collage Mall",
      location: "Jalandhar",
      address: "Viva Collage Mall, Urban Estate"
    },
    {
      name: "Wave Cinemas",
      location: "Jalandhar",
      address: "Wave Mall, Nakodar Road"
    },
    {
      name: "Satyam Cinemas",
      location: "Jalandhar",
      address: "Near Jyoti Chowk"
    },
    {
      name: "Cinépolis",
      location: "Jalandhar",
      address: "City Centre Mall"
    }
  ];

  return (
    <>
      <Navbar />

      <div className="p-6">
        <h2 className="text-2xl font-bold mb-6">
          Select Cinema Hall for <span className="text-red-400">{movie.Title}</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {halls.map((hall, i) => (
            <div
              key={i}
              onClick={() => navigate("/showtime", { state: { movie, hall } })}
              className="bg-gray-800 p-6 rounded-lg cursor-pointer hover:bg-gray-700 transition shadow-lg"
            >
              <h3 className="text-xl font-semibold text-white">{hall.name}</h3>
              <p className="text-gray-400">{hall.address}</p>
              <p className="text-sm text-gray-500">{hall.location}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
