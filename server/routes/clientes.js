
import express from "express";
import { connectToDatabase } from "../lib/db.js";
import { verifyToken } from "./authRoutes.js";
import cors from "cors";

const router = express.Router();

// Habilitar CORS
router.use(cors());

// CREAR CLIENTE
router.post("/", verifyToken, async (req, res) => {
  const { nombre, dni, email, estado, ingreso, id_profe } = req.body;
  try {
    const db = await connectToDatabase();
    await db.query(
      `INSERT INTO clientes (nombre, dni, email, estado, ingreso, id_profe)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [nombre, dni, email, estado, ingreso, id_profe]
    );
    res.status(201).json({ message: "Cliente creado correctamente" });
  } catch (err) {
    console.error("ERROR BACKEND:", err);
    res.status(500).json({ error: err.message });
  }
});

// BUSCAR CLIENTE POR DNI
router.get("/:dni", verifyToken, async (req, res) => {
  try {
    const db = await connectToDatabase();
    const [rows] = await db.query(
      "SELECT * FROM clientes WHERE dni = ?",
      [req.params.dni]
    );

    if (rows.length === 0)
      return res.status(404).json({ message: "Cliente no encontrado" });

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// EDITAR CLIENTE
router.put("/:id", verifyToken, async (req, res) => {
  const { nombre, dni, email, estado, ingreso, id_profe } = req.body;
  try {
    const db = await connectToDatabase();
    await db.query(
      `UPDATE clientes
       SET nombre=?, dni=?, email=?, estado=?, ingreso=?, id_profe=?
       WHERE id_clientes=?`,
      [nombre, dni, email, estado, ingreso, id_profe, req.params.id]
    );
    res.json({ message: "Cliente actualizado correctamente" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DESACTIVAR CLIENTE (en lugar de eliminar físicamente)
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const db = await connectToDatabase();
    await db.query(
      "UPDATE clientes SET estado='inactivo' WHERE id_clientes = ?",
      [req.params.id]
    );
    res.json({ message: "Cliente desactivado correctamente" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }

});
// LISTAR TODOS LOS CLIENTES
router.get("/", verifyToken, async (req, res) => {

  try {
    const db = await connectToDatabase();
    const [rows] = await db.query("SELECT * FROM clientes WHERE estado='activo'");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

