// Project 3 - Database Integration
// Demonstrates:
//  - Designing a database schema (structured records with rules)
//  - Full CRUD operations (Create, Read, Update, Delete)
//  - Proper data handling & validation
//  - Permanent storage in a database file (data survives server restarts)
//
// Note: We use a JSON file as the storage engine (via Node's built-in "fs"
// module) instead of a package like better-sqlite3, because that package
// needs a C++ compiler (Visual Studio Build Tools) installed on Windows.
// This keeps things 100% dependency-free for storage while still teaching
// the same core concept: the server reads and writes to a persistent file
// instead of keeping data only in memory.

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());
const PORT = 3000;

// ---- 1. Our "database" file ----
const DB_FILE = path.join(__dirname, "database.json");

// If the database file doesn't exist yet, create it with an empty schema
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify({ users: [], nextId: 1 }, null, 2));
}

// ---- Helper functions to read/write the database ----
function readDB() {
  const raw = fs.readFileSync(DB_FILE, "utf-8");
  return JSON.parse(raw);
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// ================= ROUTES (CRUD) =================

// CREATE -> POST /users
app.post("/users", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "name and email are required" });
  }
  if (!email.includes("@")) {
    return res.status(400).json({ error: "Invalid email format" });
  }

  const db = readDB();

  // UNIQUE constraint (enforced manually, same idea as SQL's UNIQUE)
  const emailExists = db.users.some((u) => u.email === email);
  if (emailExists) {
    return res.status(400).json({ error: "Email already exists" });
  }

  const newUser = { id: db.nextId, name, email };
  db.users.push(newUser);
  db.nextId++;
  writeDB(db);

  res.status(201).json(newUser);
});

// READ ALL -> GET /users
app.get("/users", (req, res) => {
  const db = readDB();
  res.status(200).json(db.users);
});

// READ ONE -> GET /users/:id
app.get("/users/:id", (req, res) => {
  const db = readDB();
  const user = db.users.find((u) => u.id === Number(req.params.id));

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  res.status(200).json(user);
});

// UPDATE -> PUT /users/:id
app.put("/users/:id", (req, res) => {
  const { name, email } = req.body;
  const db = readDB();
  const user = db.users.find((u) => u.id === Number(req.params.id));

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  if (!name || !email) {
    return res.status(400).json({ error: "name and email are required" });
  }

  user.name = name;
  user.email = email;
  writeDB(db);

  res.status(200).json(user);
});

// DELETE -> DELETE /users/:id
app.delete("/users/:id", (req, res) => {
  const db = readDB();
  const index = db.users.findIndex((u) => u.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ error: "User not found" });
  }

  db.users.splice(index, 1);
  writeDB(db);

  res.status(204).send(); // 204 = No Content (successful delete)
});

// Catch-all for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Database file: database.json`);
});
