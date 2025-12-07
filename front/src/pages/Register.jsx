import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const [values, setValues] = useState({
    username: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChanges = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:3000/auth/register",
        values
      );

      if (response.status === 201) {
        navigate("/login");
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4">
      
      {/* Contenedor principal */}
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl px-8 py-10 border border-white/20 animate-fadeIn">

        {/* Título */}
        <h2 className="text-3xl font-extrabold text-white text-center mb-7 tracking-wide">
          Crear Cuenta 
        </h2>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Nombre */}
          <div>
            <label className="text-gray-200 font-medium mb-1 block">
              Nombre
            </label>
            <input
              type="text"
              placeholder="Ingrese su nombre"
              className="w-full px-4 py-3 rounded-xl bg-black/20 text-gray-100 border border-white/20 placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
              name="username"
              onChange={handleChanges}
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-gray-200 font-medium mb-1 block">
              Email
            </label>
            <input
              type="email"
              placeholder="correo@gmail.com"
              className="w-full px-4 py-3 rounded-xl bg-black/20 text-gray-100 border border-white/20 placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
              name="email"
              onChange={handleChanges}
            />
          </div>

          {/* Contraseña */}
          <div>
            <label className="text-gray-200 font-medium mb-1 block">
              Contraseña
            </label>
            <input
              type="password"
              placeholder="********"
              className="w-full px-4 py-3 rounded-xl bg-black/20 text-gray-100 border border-white/20 placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
              name="password"
              onChange={handleChanges}
            />
          </div>

          {/* Botón */}
          <button
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl shadow-lg transition-all transform hover:scale-[1.03] active:scale-95"
          >
            Registrarse
          </button>
        </form>

        {/* Enlace */}
        <div className="text-center mt-6">
          <span className="text-gray-300">¿Ya tienes cuenta?</span>
          <Link
            to="/login"
            className="text-green-400 font-semibold hover:underline ml-1"
          >
            Iniciar sesión
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
