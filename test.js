const pool = require("./db");

async function testKoneksi() {
  try {
    const res = await pool.query("SELECT NOW()");
    console.log("Database TERHUBUNG");
    console.log(res.rows[0]);
  } catch (err) {
    console.log("Database GAGAL TERHUBUNG");
    console.error(err.message);
  }
}

testKoneksi();
const express = require('express');
const app = express();
const pool = require("./db"); // pastikan db.js export Pool dari pg
const port = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// View engine
app.set('view engine', 'hbs');
app.set('views', 'src/views');
app.use("/assets", express.static("src/assets"));

// Tambah project
app.post("/api/projects", async (req, res) => {
    const { nama, mulai, selesai, deskripsi, teknologi, gambar } = req.body;
    try {
        const result = await pool.query(
            "INSERT INTO projects (nama, mulai, selesai, deskripsi, teknologi, gambar) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *",
            [nama, mulai, selesai, deskripsi, teknologi, gambar]
        );
        res.status(201).json({ message: "Project berhasil disimpan", project: result.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Terjadi kesalahan server" });
    }
});

// Ambil semua project
app.get("/api/projects", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM projects ORDER BY id ASC");
        res.json(result.rows); // HARUS berupa array
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Terjadi kesalahan server" });
    }
});

app.get('/myproject', (req, res) => {
  res.render('myproject')
})

// Render halaman index (opsional)
app.get('/index', (req, res) => res.render('index'));

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
