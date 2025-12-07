import express from "express";
import { connectToDatabase } from "../lib/db.js";
import { verifyToken } from "./authRoutes.js";

const router = express.Router();

// Crear profesor
router.post("/", verifyToken, async (req, res) => {
    const { nombre, especialidad, telefono } = req.body;
    try {
        const db = await connectToDatabase();
        await db.query(
            "INSERT INTO profesores (nombre, especialidad, telefono) VALUES (?, ?, ?)",
            [nombre, especialidad, telefono]
        );
        res.status(201).json({ message: "Profesor registrado" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Listar profesores
router.get("/", verifyToken, async (req, res) => {
    try {
        const db = await connectToDatabase();
        const [rows] = await db.query("SELECT * FROM profesores");
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
router.put("/:id", verifyToken, async (req, res) => {
  const { id } = req.params;
  const { nombre, especialidad, telefono } = req.body;

  try {
    const db = await connectToDatabase();
    await db.query(
      "UPDATE profesores SET nombre=?, especialidad=?, telefono=? WHERE id_profe=?",
      [nombre, especialidad, telefono, id]
    );

    res.json({ message: "Profesor actualizado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.delete("/:id", verifyToken, async (req, res) => {
  const { id } = req.params;

  try {
    const db = await connectToDatabase();
    await db.query("DELETE FROM profesores WHERE id_profe=?", [id]);
    res.json({ message: "Profesor eliminado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
