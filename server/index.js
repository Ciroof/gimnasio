import express from 'express'
import cors from 'cors'

import router from './routes/authRoutes.js';
import routerclientes from './routes/clientes.js';
import routerProfesores from './routes/profesores.js';
import routerMembresias from './routes/membresias.js';
import routerPagos from './routes/pagos.js';
import estadisticasRoutes from "./routes/estadisticas.js";


const app = express();
app.use(cors());
app.use(express.json());

app.use('/auth', router);
app.use('/api/clientes', routerclientes);
app.use('/api/profesores', routerProfesores);
app.use('/api/membresias', routerMembresias);
app.use('/api/pagos', routerPagos);
app.use("/api/estadisticas", estadisticasRoutes);

app.listen(3000, ()=> {
    console.log("Servidor escuchando en el puerto 3000");
});
