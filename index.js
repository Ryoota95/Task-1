const express = require('express')
const { Client } = require('pg')
const path = require('path')


const app = express()
app.set('views', path.join(__dirname, 'src', 'views'))
app.set('view engine', 'hbs')
app.use(express.urlencoded({ extended: true }))
app.use("/assets", express.static("src/assets"))

const db = new Client({
  user: 'postgres',
  host: 'localhost',
  database: 'myproject',
  password: 'ray123',
  port: 5433,
})

db.connect()

// ===== GET =====
app.get('/', async (req, res) => {
  const result = await db.query('SELECT * FROM myproject')
  res.render('project', { projects: result.rows })
})

// ===== POST =====
app.post('/project', async (req, res) => {
  const { nama, mulai, selesai, deskripsi, teknologi, gambar } = req.body

  const tech = Array.isArray(teknologi)
    ? teknologi.join(', ')
    : teknologi || ''

  await db.query(
    `INSERT INTO myproject 
     (nama, mulai, selesai, deskripsi, teknologi, gambar)
     VALUES ($1,$2,$3,$4,$5,$6)`,
    [nama, mulai, selesai, deskripsi, tech, gambar]
  )

  res.redirect('/')
})

app.get('/project', (req, res) => {
  res.render('project')
})

app.get('/index', (req, res) => {
  res.render('index')
})

app.listen(3000, () => {
  console.log('Server jalan di port 3000')
})
