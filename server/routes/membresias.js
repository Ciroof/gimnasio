import express from "express";
import { connectToDatabase } from "../lib/db.js";
import { verifyToken } from "./authRoutes.js";

const router = express.Router();

// Crear Membresía
router.post("/", verifyToken, async (req, res) => {
  const { nombre, duracion_mes, precio } = req.body;
  try {
    const db = await connectToDatabase();
    await db.query(
      "INSERT INTO membresias (nombre, duracion_mes, precio) VALUES (?, ?, ?)",
      [nombre, duracion_mes, precio]
    );
    res.status(201).json({ message: "Membresía registrada" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Listar Membresías
router.get("/", verifyToken, async (req, res) => {

  try {
    const db = await connectToDatabase();
    const [rows] = await db.query("SELECT * FROM membresias");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Editar Membresía
router.put("/:id", verifyToken, async (req, res) => {
  const { nombre, duracion_mes, precio } = req.body;
  try {
    const db = await connectToDatabase();
    await db.query(
      "UPDATE membresias SET nombre=?, duracion_mes=?, precio=? WHERE id_membresia=?",
      [nombre, duracion_mes, precio, req.params.id]
    );
    res.json({ message: "Membresía actualizada" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Eliminar Membresía
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const db = await connectToDatabase();
    await db.query("DELETE FROM membresias WHERE id_membresia=?", [req.params.id]);
    res.json({ message: "Membresía eliminada" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
