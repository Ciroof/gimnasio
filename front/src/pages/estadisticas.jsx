import { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

function Estadisticas() {
  const [stats, setStats] = useState({
    totalMensual: 0,
    clientesActivos: 0,
    clientesPorMembresia: []
  });

  useEffect(() => {
    axios.get("http://localhost:3000/api/estadisticas")
      .then(res => setStats(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6">
      <div className="max-w-4xl mx-auto space-y-10 animate-fadeIn">

        {/* TITULO */}
        <h1 className="text-4xl font-bold tracking-wide mb-6">📊 Dashboard del Gimnasio</h1>

        {/* TARJETAS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl">
            <h3 className="text-xl font-semibold mb-2">Total Mensual Recaudado</h3>
            <p className="text-3xl font-bold">${stats.totalMensual}</p>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl">
            <h3 className="text-xl font-semibold mb-2">Clientes Activos</h3>
            <p className="text-3xl font-bold">{stats.clientesActivos}</p>
          </div>
        </div>

        {/* GRÁFICO DE CLIENTES POR MEMBRESÍA */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl mt-10">
          <h2 className="text-2xl font-bold mb-4">Clientes por Membresía</h2>
          <div style={{ width: "100%", height: "350px" }}>
            <ResponsiveContainer>
              <BarChart
                data={stats.clientesPorMembresia}
                margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff33" />
                <XAxis dataKey="membresia" stroke="#fff" />
                <YAxis stroke="#fff" />
                <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', color: '#fff' }} />
                <Legend wrapperStyle={{ color: "#fff" }} />
                <Bar dataKey="cantidad" fill="#FD79A8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Estadisticas;
