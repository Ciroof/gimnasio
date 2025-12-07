import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const [values, setValues] = useState({
    email: "",
    password: "",
  });

  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setValues({
      ...values,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    try {
      const response = await axios.post(
        "http://localhost:3000/auth/login",
        values
      );

      if (response.data?.token) {
        localStorage.setItem("token", response.data.token);
        navigate("/");
      } else {
        setErrorMsg("No se recibió el token del servidor.");
      }
    } catch (err) {
      console.log("LOGIN ERROR:", err);

      if (err.response) {
        setErrorMsg(err.response.data?.message || "Credenciales inválidas.");
      } else {
        setErrorMsg("Error de conexión con el servidor.");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4">
      
      {/* Contenedor principal */}
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl px-8 py-10 border border-white/20 animate-fadeIn">

        {/* Título */}
        <h2 className="text-3xl font-extrabold text-white text-center mb-7 tracking-wide">
          Bienvenido 
        </h2>

        {/* Mensaje de error */}
        {errorMsg && (
          <div className="bg-red-500/20 text-red-300 p-3 mb-4 text-center rounded-lg border border-red-500/30">
            {errorMsg}
          </div>
        )}

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Email */}
          <div>
            <label className="text-gray-200 font-medium mb-1 block">
              Email
            </label>
            <input
              type="email"
              placeholder="Ej: correo@gmail.com"
              className="w-full px-4 py-3 rounded-xl bg-black/20 text-gray-100 border border-white/20 placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
              name="email"
              onChange={handleChange}
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-gray-200 font-medium mb-1 block">
              Contraseña
            </label>
            <input
              type="password"
              placeholder="********"
              className="w-full px-4 py-3 rounded-xl bg-black/20 text-gray-100 border border-white/20 placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
              name="password"
              onChange={handleChange}
            />
          </div>

          {/* Botón */}
          <button
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl shadow-lg transition-all transform hover:scale-[1.03] active:scale-95"
          >
            Iniciar Sesión
          </button>
        </form>

        {/* Enlace registro */}
        <div className="text-center mt-6">
          <span className="text-gray-300">¿No tienes cuenta?</span>
          <Link
            to="/register"
            className="text-green-400 font-semibold hover:underline ml-1"
          >
            Crear cuenta
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
