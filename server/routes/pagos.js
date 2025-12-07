import express from "express";
import { connectToDatabase } from "../lib/db.js";
import { verifyToken } from "./authRoutes.js";

const router = express.Router();

/* ============================================================
   CREAR PAGO
   ============================================================ */
router.post("/", verifyToken, async (req, res) => {

  const { id_clientes, id_membresia, fecha_pago, monto, fecha_inicio, fecha_fin } = req.body;

  if (!id_clientes || !id_membresia || !fecha_pago || !monto) {
    return res.status(400).json({ error: "Campos obligatorios faltantes." });
  }

  try {
    const db = await connectToDatabase();
    await db.query(
      `INSERT INTO pagos 
        (id_clientes, id_membresia, fecha_pago, monto, fecha_inicio, fecha_fin) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [id_clientes, id_membresia, fecha_pago, monto, fecha_inicio || null, fecha_fin || null]
    );

    res.status(201).json({ message: "Pago registrado correctamente." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ============================================================
   LISTAR PAGOS (con JOIN)
   ============================================================ */
router.get("/", verifyToken, async (req, res) => {
  try {
    const db = await connectToDatabase();
    const [rows] = await db.query(`
      SELECT 
        p.*, 
        c.nombre AS nombre,
        c.dni AS dni,
        m.nombre AS membresia
      FROM pagos p
      INNER JOIN clientes c ON c.id_clientes = p.id_clientes
      INNER JOIN membresias m ON m.id_membresia = p.id_membresia
      ORDER BY p.fecha_pago DESC
    `);
    res.json(rows);
  } catch (err) {
    console.error("ERROR EN GET /pagos:", err);
    res.status(500).json({ error: err.message });
  }
});

/* ============================================================
   EDITAR PAGO
   ============================================================ */
router.put("/:id", verifyToken, async (req, res) => {
  const { id_clientes, id_membresia, fecha_pago, monto, fecha_inicio, fecha_fin } = req.body;

  if (!id_clientes || !id_membresia || !fecha_pago || !monto) {
    return res.status(400).json({ error: "Campos obligatorios faltantes." });
  }

  try {
    const db = await connectToDatabase();
    await db.query(
      `UPDATE pagos 
       SET id_clientes=?, id_membresia=?, fecha_pago=?, monto=?, fecha_inicio=?, fecha_fin=? 
       WHERE id_pago=?`,
      [
        id_clientes,
        id_membresia,
        fecha_pago,
        monto,
        fecha_inicio || null,
        fecha_fin || null,
        req.params.id,
      ]
    );

    res.json({ message: "Pago actualizado correctamente." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ============================================================
   ELIMINAR PAGO
   ============================================================ */
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const db = await connectToDatabase();
    await db.query("DELETE FROM pagos WHERE id_pago=?", [req.params.id]);

    res.json({ message: "Pago eliminado correctamente." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
