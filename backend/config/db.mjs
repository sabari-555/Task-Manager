import mysql from "mysql2";
import fs from "fs";

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    port: Number(process.env.DB_PORT) || 4000,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    ssl: {
        ca: fs.readFileSync(process.env.DB_SSL_CA)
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