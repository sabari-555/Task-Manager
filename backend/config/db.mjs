import mysql from "mysql2";

const sslCa = process.env.DB_SSL_CA;

if (!sslCa) {
    throw new Error("DB_SSL_CA environment variable is missing");
}

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    port: Number(process.env.DB_PORT) || 4000,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    ssl: {
        ca: sslCa
    }
});

db.connect((err) => {
     if (err) {
        console.error("Database connection failed:", err.message);
    } else {
        console.log("TiDB Cloud connected successfully!");
    }
})

export default db;