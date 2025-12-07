import { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:3000/api";

function Pagos() {
  const [form, setForm] = useState({
    id_clientes: "",
    id_membresia: "",
    fecha_pago: "",
    monto: "",
    fecha_inicio: "",
    fecha_fin: "",
  });

  const [pagos, setPagos] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [membresias, setMembresias] = useState([]);
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [loading, setLoading] = useState({
    pagos: true,
    clientes: true,
    membresias: true,
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    await Promise.all([
      cargar("/pagos", setPagos, "pagos"),
      cargar("/clientes", setClientes, "clientes"),
      cargar("/membresias", setMembresias, "membresias"),
    ]);
  };

  const cargar = async (url, setState, key) => {
    setLoading((prev) => ({ ...prev, [key]: true }));

    try {
      const res = await axios.get(`${API_BASE}${url}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!Array.isArray(res.data))
        throw new Error(`Respuesta inválida de ${key}`);

      setState(res.data);
    } catch (err) {
      setMsg(err.message);
      setState([]);
    } finally {
      setLoading((prev) => ({ ...prev, [key]: false }));
    }
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.id_clientes || !form.id_membresia) {
      setMsg("Debe seleccionar cliente y membresía ❌");
      return;
    }

    try {
      if (editId) {
        await axios.put(`${API_BASE}/pagos/${editId}`, form, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setMsg("Pago actualizado ✔️");
      } else {
        await axios.post(`${API_BASE}/pagos`, form, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setMsg("Pago registrado ✔️");
      }

      setForm({
        id_clientes: "",
        id_membresia: "",
        fecha_pago: "",
        monto: "",
        fecha_inicio: "",
        fecha_fin: "",
      });

      setEditId(null);
      cargar("/pagos", setPagos, "pagos");
    } catch (err) {
      setMsg(err.response?.data?.error || "Error ❌");
    }
  };

  const editar = (p) => {
    setEditId(p.id_pago);
    setForm({
      id_clientes: p.id_clientes,
      id_membresia: p.id_membresia,
      fecha_pago: p.fecha_pago?.substring(0, 10) || "",
      monto: p.monto,
      fecha_inicio: p.fecha_inicio?.substring(0, 10) || "",
      fecha_fin: p.fecha_fin?.substring(0, 10) || "",
    });
  };

  const eliminar = async (id) => {
    if (!confirm("¿Eliminar este pago?")) return;

    try {
      await axios.delete(`${API_BASE}/pagos/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMsg("Pago eliminado ✔️");
      cargar("/pagos", setPagos, "pagos");
    } catch (err) {
      setMsg(err.response?.data?.error || "Error ❌");
    }
  };

  const pagosFiltrados = pagos.filter((p) => {
    if (!busqueda) return false;
    const texto = busqueda.toLowerCase();
    return (
      p.nombre?.toLowerCase().includes(texto) ||
      p.apellido?.toLowerCase().includes(texto) ||
      p.dni?.toString().includes(texto) ||
      p.membresia?.toLowerCase().includes(texto)
    );
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6">
      <div className="max-w-4xl mx-auto space-y-10 animate-fadeIn">

        {/* REGISTRAR / EDITAR PAGO */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-xl space-y-4">

          <h2 className="text-3xl font-bold tracking-wide">
            {editId ? "Editar Pago" : "Registrar Pago"}
          </h2>

          {msg && (
            <div className="p-3 bg-green-600/20 border border-green-600 text-green-300 rounded-xl">
              {msg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            <select
              name="id_clientes"
              value={form.id_clientes}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
            >
              <option value="">Seleccionar Cliente</option>
              {clientes.map((c) => (
                <option key={c.id_clientes} value={c.id_clientes}>
                  {c.nombre} {c.apellido}
                </option>
              ))}
            </select>

            <select
              name="id_membresia"
              value={form.id_membresia}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
            >
              <option value="">Seleccionar Membresía</option>
              {membresias.map((m) => (
                <option key={m.id_membresia} value={m.id_membresia}>
                  {m.nombre}
                </option>
              ))}
            </select>

            <input
              name="fecha_pago"
              type="date"
              value={form.fecha_pago}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
              required
            />

            <input
              name="monto"
              type="number"
              placeholder="Monto"
              value={form.monto}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
            />

            <input
              name="fecha_inicio"
              type="date"
              value={form.fecha_inicio}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
            />

            <input
              name="fecha_fin"
              type="date"
              value={form.fecha_fin}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
            />

            <button className="w-full bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-xl font-bold shadow-lg transition hover:scale-105">
              {editId ? "Guardar Cambios" : "Registrar Pago"}
            </button>
          </form>
        </div>

        {/* BUSCAR PAGOS */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-xl space-y-4">

          <h2 className="text-3xl font-bold tracking-wide">Buscar Pagos</h2>

          <input
            type="text"
            placeholder="Buscar por nombre, apellido, DNI..."
            className="w-full px-4 py-3 rounded-xl bg-black/20 text-gray-100 border border-white/20"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          {loading.pagos ? (
            <p className="text-gray-400">Cargando...</p>
          ) : pagosFiltrados.length === 0 ? (
            <p className="text-gray-400">No hay resultados.</p>
          ) : (
            pagosFiltrados.map((p) => (
              <div
                key={p.id_pago}
                className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2 backdrop-blur shadow-lg"
              >
                <p><span className="font-bold">Cliente:</span> {p.nombre} {p.apellido}</p>
                <p><span className="font-bold">DNI:</span> {p.dni}</p>
                <p><span className="font-bold">Membresía:</span> {p.membresia}</p>
                <p><span className="font-bold">Fecha Pago:</span> {p.fecha_pago}</p>
                <p><span className="font-bold">Monto:</span> ${p.monto}</p>

                <div className="flex gap-3 pt-3">
                  <button
                    onClick={() => editar(p)}
                    className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-xl shadow-lg transition hover:scale-105"
                  >
                    Editar
                  </button>

                  <button
                    onClick={() => eliminar(p.id_pago)}
                    className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-xl shadow-lg transition hover:scale-105"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Pagos;
