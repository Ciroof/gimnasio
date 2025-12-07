import React, { useState, useEffect } from "react";
import axios from "axios";

const API_BASE = "http://localhost:3000/api";

const GestionClientes = () => {
  const [dniCliente, setDniCliente] = useState("");
  const [cliente, setCliente] = useState(null);
  const [editando, setEditando] = useState(false);
  const [valoresEditados, setValoresEditados] = useState({});
  const [profesores, setProfesores] = useState([]);
  const [form, setForm] = useState({
    nombre: "",
    dni: "",
    email: "",
    estado: "",
    ingreso: "",
    id_profe: "",
  });

  const token = localStorage.getItem("token");

  // Cargar profesores
  useEffect(() => {
    const fetchProfesores = async () => {
      try {
        const res = await axios.get(`${API_BASE}/profesores`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfesores(Array.isArray(res.data) ? res.data : []);
      } catch (error) {
        console.error("Error al cargar profesores:", error);
        setProfesores([]);
      }
    };
    fetchProfesores();
  }, [token]);

  // Buscar cliente
  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get(`${API_BASE}/clientes/${dniCliente}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCliente(res.data);
      setValoresEditados(res.data);
      setEditando(false);
    } catch (error) {
      setCliente(null);
      alert("Cliente no encontrado");
    }
  };

  // Crear cliente
  const handleSubmitNuevo = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE}/clientes`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Cliente creado correctamente");
      setForm({
        nombre: "",
        dni: "",
        email: "",
        estado: "",
        ingreso: "",
        id_profe: "",
      });
    } catch (error) {
      alert("Error al crear cliente");
    }
  };

  // Editar
  const handleEdit = () => setEditando(true);
  const handleChange = (e) =>
    setValoresEditados({ ...valoresEditados, [e.target.name]: e.target.value });

  const handleSave = async () => {
    try {
      await axios.put(
        `${API_BASE}/clientes/${cliente.id_clientes}`,
        valoresEditados,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Cliente actualizado correctamente");
      setCliente(valoresEditados);
      setEditando(false);
    } catch (error) {
      alert("Error al guardar los cambios");
    }
  };

  // Desactivar
  const handleDelete = async () => {
    if (!window.confirm("¿Desactivar este cliente?")) return;
    try {
      await axios.put(
        `${API_BASE}/clientes/${cliente.id_clientes}`,
        { ...cliente, estado: "inactivo" },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Cliente desactivado");
      setCliente(null);
      setDniCliente("");
      setValoresEditados({});
    } catch (error) {
      alert("Error al desactivar");
    }
  };

  const getNombreProfesor = (id) => {
    const prof = profesores.find((p) => p.id_profe === id);
    return prof ? prof.nombre : "Sin asignar";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6">

      <div className="max-w-4xl mx-auto space-y-10 animate-fadeIn">

        {/* Buscar Cliente */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-xl space-y-4">
          <h2 className="text-3xl font-bold tracking-wide">Buscar Cliente por DNI</h2>

          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              className="w-full px-4 py-3 rounded-xl bg-black/20 text-gray-100 border border-white/20 placeholder-gray-400 focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition"
              placeholder="DNI del cliente"
              value={dniCliente}
              onChange={(e) => setDniCliente(e.target.value)}
            />
            <button
              type="submit"
              className="bg-yellow-500 hover:bg-yellow-600 transition-all px-6 py-3 rounded-xl font-semibold shadow-lg hover:scale-105"
            >
              Buscar
            </button>
          </form>

          {/* Información del cliente */}
          {cliente && (
            <div className="mt-4 bg-white/5 border border-white/10 rounded-xl p-4 space-y-4 backdrop-blur">
              {!editando ? (
                <>
                  <p><span className="font-bold">Nombre:</span> {cliente.nombre}</p>
                  <p><span className="font-bold">DNI:</span> {cliente.dni}</p>
                  <p><span className="font-bold">Email:</span> {cliente.email}</p>
                  <p><span className="font-bold">Estado:</span> {cliente.estado}</p>
                  <p><span className="font-bold">Profesor:</span> {getNombreProfesor(cliente.id_profe)}</p>

                  <div className="flex gap-3 pt-3">
                    <button
                      onClick={handleEdit}
                      className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-xl shadow-lg transition hover:scale-105"
                    >
                      Editar
                    </button>
                    <button
                      onClick={handleDelete}
                      className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-xl shadow-lg transition hover:scale-105"
                    >
                      Desactivar
                    </button>
                  </div>
                </>
              ) : (
                <div className="space-y-3">
                  <input
                    name="nombre"
                    value={valoresEditados.nombre}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
                  />

                  <input
                    name="dni"
                    value={valoresEditados.dni}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
                  />

                  <input
                    name="email"
                    value={valoresEditados.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
                  />

                  <select
                    name="estado"
                    value={valoresEditados.estado}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
                  >
                    <option value="">Seleccionar estado</option>
                    <option value="activo">Activo</option>
                    <option value="inactivo">Inactivo</option>
                  </select>

                  <select
                    name="id_profe"
                    value={valoresEditados.id_profe}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
                  >
                    <option value="">Sin asignar</option>
                    {profesores.map((p) => (
                      <option key={p.id_profe} value={p.id_profe}>
                        {p.nombre}
                      </option>
                    ))}
                  </select>

                  <button
                    onClick={handleSave}
                    className="w-full mt-3 bg-green-600 hover:bg-green-700 px-4 py-3 rounded-xl shadow-lg transition transform hover:scale-105"
                  >
                    Guardar Cambios
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Registrar Cliente */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-xl space-y-4">
          <h2 className="text-3xl font-bold tracking-wide">Registrar Cliente</h2>

          <form onSubmit={handleSubmitNuevo} className="space-y-4">
            <input
              name="nombre"
              placeholder="Nombre completo"
              className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            />

            <input
              name="dni"
              placeholder="DNI"
              className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
              value={form.dni}
              onChange={(e) => setForm({ ...form, dni: e.target.value })}
            />

            <input
              name="email"
              placeholder="Email"
              className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <select
              name="estado"
              className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
              value={form.estado}
              onChange={(e) => setForm({ ...form, estado: e.target.value })}
            >
              <option value="">Seleccionar estado</option>
              <option value="activo">Activo</option>
              <option value="inactivo">Inactivo</option>
            </select>

            <input
              name="ingreso"
              type="date"
              className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
              value={form.ingreso}
              onChange={(e) => setForm({ ...form, ingreso: e.target.value })}
            />

            <select
              name="id_profe"
              value={form.id_profe}
              onChange={(e) => setForm({ ...form, id_profe: e.target.value })}
              className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
            >
              <option value="">Sin asignar</option>
              {profesores.map((p) => (
                <option key={p.id_profe} value={p.id_profe}>
                  {p.nombre}
                </option>
              ))}
            </select>

            <button className="w-full bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-xl font-bold shadow-lg transition hover:scale-105">
              Registrar Cliente
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default GestionClientes;
