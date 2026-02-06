import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "portfolio_db",
  port: 3307   // ✅ MySQL port yahin aata hai
});

db.connect((err) => {
  if (err) {
    console.error("DB Error ❌", err);
  } else {
    console.log("MySQL Connected ✅");
  }
});

export default db;
