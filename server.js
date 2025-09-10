import express from "express";
import cors from "cors";
import db from "../database/index.js"; // 👈 import db here

const PORT = 8005;
const app = express();

app.use(cors());
app.use(express.json());

// Insert new record
app.post("/api", async (req, res) => {
  try {
    const { title, artist, price, year } = req.body;

    await db.exec(`
      INSERT INTO solardrive(title, artist, price, year)
      VALUES('${title}', '${artist}', '${price}', '${year}');
    `);

    res.send({ message: "Inserted Successfully" });
  } catch (err) {
    console.error("Insert failed:", err);
    res.status(500).send({ error: "Insert failed" });
  }
});

// Query all records
app.get("/api", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM solardrive");
    res.send(result.rows ?? []);
  } catch (err) {
    console.error("Query failed:", err);
    res.status(500).send({ error: "Query failed" });
  }
});

app.listen(PORT, () =>
  console.log(`Server running: http://localhost:${PORT}`)
);
