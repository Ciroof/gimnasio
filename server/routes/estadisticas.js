import express from "express";
import { connectToDatabase } from "../lib/db.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const db = await connectToDatabase();

    // 1️⃣ Recaudación mensual
    const [totalMensual] = await db.query(`
      SELECT SUM(monto) AS total
      FROM pagos
      WHERE MONTH(fecha_pago) = MONTH(CURRENT_DATE())
      AND YEAR(fecha_pago) = YEAR(CURRENT_DATE());
    `);

    // 2️⃣ Total de clientes activos
    const [clientesActivos] = await db.query(`
      SELECT COUNT(*) AS total
      FROM clientes
      WHERE estado = 'activo';
    `);

    // 3️⃣ Clientes por membresía
    const [clientesPorMembresia] = await db.query(`
      SELECT m.nombre AS membresia, COUNT(DISTINCT p.id_clientes) AS cantidad
      FROM pagos p
      INNER JOIN membresias m ON m.id_membresia = p.id_membresia
      GROUP BY m.id_membresia;
    `);

    res.json({
      totalMensual: totalMensual[0].total || 0,
      clientesActivos: clientesActivos[0].total,
      clientesPorMembresia
    });

  } catch (error) {
    console.log("Error en GET /estadisticas:", error);
    res.status(500).json({ error: "Error al obtener estadísticas" });
  }
});

export default router;
