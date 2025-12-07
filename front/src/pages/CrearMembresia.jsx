import { useEffect, useState } from "react";
import axios from "axios";

function CrearMembresia() {
  const [form, setForm] = useState({ nombre: "", precio: "", duracion_mes: "" });
  const [membresias, setMembresias] = useState([]);
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState("");

  const token = localStorage.getItem("token");
  const apiUrl = "/api/membresias"; // usa proxy

  useEffect(() => {
    cargarMembresias();
  }, []);

  const cargarMembresias = async () => {
    try {
      const res = await axios.get(apiUrl, { headers: { Authorization: `Bearer ${token}` } });
      setMembresias(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setMembresias([]);
      setMsg("Error al cargar membresías ❌");
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nombre || !form.precio || !form.duracion_mes) {
      setMsg("Completa todos los campos ❌");
      return;
    }

    try {
      if (editId) {
        await axios.put(`${apiUrl}/${editId}`, form, { headers: { Authorization: `Bearer ${token}` } });
        setMsg("Membresía actualizada ✔️");
      } else {
        await axios.post(apiUrl, form, { headers: { Authorization: `Bearer ${token}` } });
        setMsg("Membresía creada ✔️");
      }
      setForm({ nombre: "", precio: "", duracion_mes: "" });
      setEditId(null);
      cargarMembresias();
    } catch (err) {
      console.error(err);
      setMsg(err.response?.data?.error || "Error ❌");
    }
  };

  const editar = (m) => {
    setEditId(m.id_membresia);
    setForm({ nombre: m.nombre, precio: m.precio, duracion_mes: m.duracion_mes });
  };

  const eliminar = async (id) => {
    if (!confirm("¿Eliminar esta membresía?")) return;
    try {
      await axios.delete(`${apiUrl}/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setMsg("Membresía eliminada ✔️");
      cargarMembresias();
    } catch (err) {
      console.error(err);
      setMsg(err.response?.data?.error || "Error ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6">
      <div className="max-w-4xl mx-auto space-y-10 animate-fadeIn">

        {/* FORMULARIO */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-xl space-y-4">
          <h2 className="text-3xl font-bold tracking-wide">{editId ? "Editar Membresía" : "Registrar Membresía"}</h2>
          {msg && (
            <div className="p-3 bg-green-600/20 border border-green-600 text-green-300 rounded-xl">
              {msg}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              name="nombre"
              placeholder="Nombre"
              className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
              value={form.nombre}
              onChange={handleChange}
              required
            />
            <input
              name="precio"
              type="number"
              placeholder="Precio"
              className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
              value={form.precio}
              onChange={handleChange}
              required
            />
            <input
              name="duracion_mes"
              type="number"
              placeholder="Duración en meses"
              className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
              value={form.duracion_mes}
              onChange={handleChange}
              required
            />
            <button className="w-full bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-xl font-bold shadow-lg transition hover:scale-105">
              {editId ? "Guardar Cambios" : "Registrar Membresía"}
            </button>
          </form>
        </div>

        {/* LISTA DE MEMBRESÍAS */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-xl space-y-4">
          <h3 className="text-3xl font-bold tracking-wide">Lista de Membresías</h3>

          {membresias.length > 0 ? (
            membresias.map((m) => (
              <div
                key={m.id_membresia}
                className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2 backdrop-blur shadow-lg"
              >
                <p><span className="font-bold">Nombre:</span> {m.nombre}</p>
                <p><span className="font-bold">Precio:</span> ${m.precio}</p>
                <p><span className="font-bold">Duración:</span> {m.duracion_mes} meses</p>

                <div className="flex gap-3 pt-3">
                  <button
                    onClick={() => editar(m)}
                    className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-xl shadow-lg transition hover:scale-105"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => eliminar(m.id_membresia)}
                    className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-xl shadow-lg transition hover:scale-105"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-400">No hay membresías registradas.</p>
          )}
        </div>

      </div>
    </div>
  );
}

export default CrearMembresia;
