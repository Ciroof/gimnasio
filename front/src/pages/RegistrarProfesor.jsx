import { useEffect, useState } from "react";
import axios from "axios";

function RegistrarProfesor() {
  const [form, setForm] = useState({ nombre: "", especialidad: "", telefono: "" });
  const [profesores, setProfesores] = useState([]);
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState("");

  const token = localStorage.getItem("token");

  // Cargar lista al iniciar
  const cargarProfesores = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/profesores", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfesores(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setProfesores([]);
    }
  };

  useEffect(() => {
    cargarProfesores();
  }, []);

  // Manejar inputs
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Crear o Editar Profesor
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(`http://localhost:3000/api/profesores/${editId}`, form, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMsg("Profesor actualizado ✔️");
      } else {
        await axios.post("http://localhost:3000/api/profesores", form, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMsg("Profesor registrado ✔️");
      }
      setForm({ nombre: "", especialidad: "", telefono: "" });
      setEditId(null);
      cargarProfesores();
    } catch (error) {
      console.error(error);
      setMsg("Error en el registro ❌");
    }
  };

  // Eliminar Profesor
  const eliminarProfesor = async (id) => {
    if (!confirm("¿Seguro que deseas eliminar este profesor?")) return;

    try {
      await axios.delete(`http://localhost:3000/api/profesores/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMsg("Profesor eliminado ✔️");
      cargarProfesores();
    } catch (err) {
      console.error(err);
      setMsg("Error al eliminar, aun tiene alumnos a su cargo ❌");
    }
  };

  // Cargar datos al editar 
  const editarProfesor = (prof) => {
    setEditId(prof.id_profe);
    setForm({ nombre: prof.nombre, especialidad: prof.especialidad, telefono: prof.telefono });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6">
      <div className="max-w-4xl mx-auto space-y-10 animate-fadeIn">

        {/* FORMULARIO */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-xl space-y-4">
          <h2 className="text-3xl font-bold tracking-wide">{editId ? "Editar Profesor" : "Registrar Profesor"}</h2>
          {msg && <div className="p-3 bg-green-600/20 border border-green-600 text-green-300 rounded-xl">{msg}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              name="nombre"
              placeholder="Nombre completo"
              className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
              value={form.nombre}
              onChange={handleChange}
              required
            />
            <input
              name="especialidad"
              placeholder="Especialidad"
              className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
              value={form.especialidad}
              onChange={handleChange}
              required
            />
            <input
              name="telefono"
              placeholder="Teléfono"
              className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl text-gray-100"
              value={form.telefono}
              onChange={handleChange}
              required
            />
            <button className="w-full bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-xl font-bold shadow-lg transition hover:scale-105">
              {editId ? "Guardar Cambios" : "Registrar Profesor"}
            </button>
          </form>
        </div>

        {/* LISTA DE PROFESORES */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-xl space-y-4">
          <h3 className="text-3xl font-bold tracking-wide">Lista de Profesores</h3>

          {profesores.length > 0 ? (
            profesores.map((prof) => (
              <div key={prof.id_profe} className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2 backdrop-blur shadow-lg">
                <p><span className="font-bold">Nombre:</span> {prof.nombre}</p>
                <p><span className="font-bold">Especialidad:</span> {prof.especialidad}</p>
                <p><span className="font-bold">Teléfono:</span> {prof.telefono}</p>

                <div className="flex gap-3 pt-3">
                  <button
                    onClick={() => editarProfesor(prof)}
                    className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-xl shadow-lg transition hover:scale-105"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => eliminarProfesor(prof.id_profe)}
                    className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-xl shadow-lg transition hover:scale-105"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-400">No hay profesores registrados.</p>
          )}
        </div>

      </div>
    </div>
  );
}

export default RegistrarProfesor;
