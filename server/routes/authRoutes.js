import express from 'express'
import { connectToDatabase } from '../lib/db.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const router = express.Router()

// REGISTRO DE ADMIN
router.post('/register', async (req, res) => {
    const { username, email, password } = req.body;

    try {
        const db = await connectToDatabase();

        // Verificar si existe el email
        const [rows] = await db.query(
            'SELECT * FROM admin WHERE email = ?', 
            [email]
        );

        if (rows.length > 0) {
            return res.status(409).json({ message: "user already existed" });
        }

        const hashPassword = await bcrypt.hash(password, 10);

        // Crear admin
        await db.query(
            "INSERT INTO admin (username, email, password) VALUES (?, ?, ?)",
            [username, email, hashPassword]
        );

        return res.status(201).json({ message: "user created successful" });

    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});



// LOGIN

router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const db = await connectToDatabase();

        const [rows] = await db.query(
            'SELECT * FROM admin WHERE email = ?', 
            [email]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: "user not existed" });
        }

        const admin = rows[0];

        // Comparar contraseña
        const isMatch = await bcrypt.compare(password, admin.password);

        if (!isMatch) {
            return res.status(401).json({ message: "wrong password" });
        }

        // Crear token
        const token = jwt.sign(
            { id_admin: admin.id_admin },
            process.env.JWT_KEY,
            { expiresIn: '3h' }
        );

        return res.status(200).json({ token });

    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// MIDDLEWARE PARA VALIDAR TOKEN
const verifyToken = (req, res, next) => {
    try {
        const header = req.headers['authorization'];

        if (!header) {
            return res.status(403).json({ message: "No token provided" });
        }

        // "Bearer token"
        const token = header.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_KEY);

        // Guardamos el ID del admin
        req.adminId = decoded.id_admin;

        next();

    } catch (err) {
        return res.status(401).json({ message: "Invalid token" });
    }
};


// RUTA PROTEGIDA
router.get('/home', verifyToken, async (req, res) => {
    try {
        const db = await connectToDatabase();

        const [rows] = await db.query(
            "SELECT * FROM admin WHERE id_admin = ?",
            [req.adminId]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: "user not existed" });
        }

        return res.status(200).json({ admin: rows[0] });

    } catch (err) {
        return res.status(500).json({ message: "server error" });
    }
});

export { verifyToken };
export default router;
