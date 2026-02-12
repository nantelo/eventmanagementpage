import mysql from "mysql2";
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());
const port=3000;


const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "rosie11&@",
  database: "dbeventbook_record"
});

db.connect(err => {
  if (err) console.error("Database connection error:", err);
  else console.log("Connected to MySQL.");
});

app.post("/submit", (req, res) => {
  const { firstname, lastname, username, city, state, zipcode } = req.body;

  const sql = `INSERT INTO event_record 
    (firstname, lastname, username, city, state, zipcode) 
    VALUES (?, ?, ?, ?, ?, ?)`;

  db.query(sql, [firstname, lastname, username, city, state, zipcode], (err, result) => {
    if (err) {
      console.error("Error inserting data:", err);
      res.status(500).json({ message: "Error inserting data" });
    } else {
      res.json({ message: "submitted successfully!" });
    }
  });
});



app.listen(port, () => console.log(`Server running on port ${port}`));


