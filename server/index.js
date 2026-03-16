import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import env from "dotenv";

env.config();
const app = express();
const port = process.env.MAINPORT;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


app.use(cors());
app.use(express.json()); 
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

const db = new pg.Pool({
  user: process.env.NAME,
  host: process.env.HOST,
  database: process.env.DATABASE,
  password: process.env.PASSWORD,
  port: process.env.PORT,
});

app.post("/api/create/category", async (req, res) => {
  try{
   
    const { name, color } = req.body;

    await db.query(
      "INSERT INTO categories (name, color) VALUES ($1, $2)",
      [name, color]
    );

    res.status(201).json({ success: "Category added" });
  } catch (err) {
    console.log(" Category not added:", err.message);
    res.status(500).json({ message: "didn't work: " + err.message });
  }
 
})

app.post("/api/create/note", async (req, res) => {
  try{
   
    const { title, content, idCategory } = req.body;

    await db.query(
      "INSERT INTO notes (title, body, categoryid) VALUES ($1, $2, $3)",
      [title, content, idCategory]
    );

    res.status(201).json({ success: "Category added" });
  } catch (err) {
    console.log(" Note not added:", err.message);
    res.status(500).json({ message: "didn't work: " + err.message });
  }
 
})

app.get("/categories", async (req, res) => {
  try {
    const categories = await db.query(
        "Select * from categories"
    );
    const notes = await db.query(
        "Select * from notes"
    );
     console.log("DB rows:", {
      categories: categories.rows, 
      notes: notes.rows,
      
    });
   
    res.json({
      categories: categories.rows, 
      notes: notes.rows
    });
  }
  catch(err) {
    res.status(500).json({ message: "didn't found: " + err.message });
  }
})

app.post("/data", async (req, res) => {
  try {

    const { idCategory, slug } = req.body;
    let results;
    let notes;
    if (slug) {
      results = await db.query(
        "Select * from categories where slug=$1", [slug]
    )
      notes = await db.query(
        "Select * from notes where categoryid=$1", [results.rows[0].id]
      )
    } else {
      results = await db.query(
        "Select * from categories where id=$1", [idCategory]
    )
    }
    
    res.json({results: results.rows[0], notes: notes.rows});
    console.log("DB rows color:", {results: results.rows[0]});
   

  } catch (error) {
    res.status(500).json({ message: "didn't found: " + error.message });
  }
})

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
