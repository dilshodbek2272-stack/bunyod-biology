const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const db = new sqlite3.Database("./users.db");

app.use(bodyParser.json());
app.use(express.static("public"));

// Jadval yaratish
db.run("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, firstname TEXT, lastname TEXT, phone TEXT, registered_at DATETIME DEFAULT CURRENT_TIMESTAMP)");

// Ro'yxatdan o'tish
app.post("/register", (req, res) => {
  const {firstname, lastname, phone} = req.body;
  db.run("INSERT INTO users (firstname, lastname, phone) VALUES (?,?,?)",
    [firstname, lastname, phone],
    function(err) {
      if (err) return res.status(500).send("Xatolik");
      res.send("OK");
    }
  );
});

// Admin panelda foydalanuvchilarni ko‘rish
app.get("/admin/users", (req, res) => {
  db.all("SELECT * FROM users ORDER BY registered_at DESC", [], (err, rows) => {
    if (err) return res.status(500).send("Xatolik");
    res.json(rows);
  });
});

// Serverni ishga tushirish
app.listen(3000, () => {
  console.log("Server http://localhost:3000 da ishlayapti");
});