import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";

function Dashboard() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const cards = [
    { title: "Clientes", color: "from-blue-500 to-blue-700", link: "/Clientes" },
    { title: "Pagos", color: "from-green-500 to-green-700", link: "/Pagos" },
    { title: "Membresias", color: "from-orange-500 to-orange-700", link: "/Membresias" },
    { title: "Profesores", color: "from-purple-500 to-purple-700", link: "/Profesores" },
    { title: "Estadísticas", color: "from-teal-500 to-teal-600", link: "/estadisticas" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">

      {/* Navbar moderna */}
      <nav className="w-full bg-white/10 backdrop-blur-xl border-b border-white/20 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-4">

          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img src="/Logo.png" alt="Logo" className="h-12 drop-shadow-lg" />
            <span className="text-2xl font-extrabold tracking-wide text-white">
              Mi App
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 transition-all px-4 py-2 rounded-xl text-sm font-semibold shadow-lg hover:scale-105"
            >
              Logout
            </button>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-white text-3xl"
            >
              {menuOpen ? <HiX /> : <HiMenu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white/10 backdrop-blur-xl border-t border-white/20 px-4 py-3">
            <button
              onClick={handleLogout}
              className="w-full bg-red-600 hover:bg-red-700 transition-all px-4 py-2 rounded-xl text-sm font-semibold shadow-lg"
            >
              Logout
            </button>
          </div>
        )}
      </nav>

      {/* Dashboard Content */}
      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 animate-fadeIn">

        {cards.map((card) => (
          <a key={card.title} href={card.link}>
            <div
              className={`
                bg-gradient-to-br ${card.color}
                shadow-xl rounded-2xl p-6 border border-white/10
                backdrop-blur-xl
                transform transition duration-300 hover:scale-[1.04] hover:shadow-2xl
                hover:border-white/20 cursor-pointer
              `}
            >
              <h3 className="text-2xl font-extrabold mb-1 tracking-wide">
                {card.title}
              </h3>
              <p className="text-sm opacity-90">Click para acceder</p>
            </div>
          </a>
        ))}
      </main>
    </div>
  );
}

export default Dashboard;
