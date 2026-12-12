
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const clientesRoutes = require("./routes/clientes");
const tacosRoutes = require("./routes/tacos");

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// RUTA PRINCIPAL
app.get("/", (req, res) => {
    res.json({
        mensaje: "Backend de TACOS NATTI funcionando correctamente"
    });
});

// RUTAS DEL SISTEMA
app.use("/clientes", clientesRoutes);
app.use("/tacos", tacosRoutes);

// PUERTO PARA RENDER Y LOCAL
const PORT = process.env.PORT || 3001;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor funcionando en el puerto ${PORT}`);
});
