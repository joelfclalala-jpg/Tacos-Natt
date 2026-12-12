
const mysql = require("mysql2");
const fs = require("fs");
const path = require("path");

require("dotenv").config();

const ca = process.env.DB_CA_CERT
    ? Buffer.from(
        process.env.DB_CA_CERT.replace(/\\n/g, "\n"),
        "utf8"
    )
    : process.env.DB_CA_PATH
        ? fs.readFileSync(
            path.resolve(__dirname, "..", process.env.DB_CA_PATH)
        )
        : undefined;

const configuracion = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT) || 3306,
    ssl: {
        ca,
        rejectUnauthorized: true
    }
};

const conexion = mysql.createConnection(configuracion);

conexion.connect((error) => {
    if (error) {
        console.error("Error al conectar con Aiven:", error.message);
        return;
    }

    console.log("Conexión a MySQL Aiven establecida correctamente");
});

module.exports = conexion;
