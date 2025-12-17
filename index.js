const express = require('express')
const { Client } = require('pg')
const path = require('path')
const { register } = require('module')
const bcrypt = require('bcrypt') 
const flash = require('express-flash') 
const session = require('express-session') 

const app = express()
app.set('views', path.join(__dirname, 'src', 'views'))
app.set('view engine', 'hbs')
app.use(express.urlencoded({ extended: true }))
app.use("/assets", express.static("src/assets"))
app.use(flash());
app.use(session({
  secret: 'secretkey',
  resave: 'false',
  saveUninitilized: 'true'
}))

const db = new Client({
  user: 'postgres',
  host: 'localhost',
  database: 'myproject',
  password: 'ray123',
  port: 5433,
})

db.connect()


app.get('/', async (req, res) => {
  const result = await db.query(`SELECT 
      id,
      nama,
      TO_CHAR(mulai, 'DD-MM-YYYY') AS mulai,
      TO_CHAR(selesai, 'DD-MM-YYYY') AS selesai,
      deskripsi,
      teknologi,
      gambar
    FROM myproject`)
  res.render('project', { projects: result.rows })
})


app.post('/project', async (req, res) => {
  let { nama, mulai, selesai, deskripsi, teknologi, gambar } = req.body

  mulai = mulai || null;
  selesai = selesai || null;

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

   let userData
  if(req.session.user){
   userData = req.session.user.nama;
  }
  res.render('project', {userData})
})

app.get('/index', (req, res) => {
  res.render('index')
})

app.get('/login', login);
app.post('/login', handlelogin) 
app.get('/registrasi', registrasi)
app.post('/registrasi', handleregistrasi)

app.get('/logout', (req, res) => {
  req.session.destroy(err => {
    if(err){
      console.log(err);
      return res.send('Gagal logout');
    }
    res.redirect('/login');
  });
});

function login (req, res){
  res.render('login', { message:req.flash("error")});
}
function registrasi (req, res){
  res.render('registrasi', { message:req.flash("error")});

}

async function handleregistrasi(req, res) {
  let { nama, email, password } = req.body;

  const isregistered = await db.query(
    'SELECT * FROM public.user WHERE email = $1',
    [email]
  );

  if (isregistered.rows.length > 0) {
    req.flash("error", "Email telah digunakan");
    return res.redirect('/registrasi');
  }

  const hashedpassword = await bcrypt.hash(password, 10);

  await db.query(
    'INSERT INTO public.user(nama, email, password) VALUES ($1, $2, $3)',
    [nama, email, hashedpassword]
  );

  res.redirect("/login");
}


async function handlelogin(req, res){
  const { email, password } = req.body

   const isregistered = await db.query(`SELECT * FROM public.user WHERE email='${email}'`)

   const isMatch = await bcrypt.compare(password, isregistered.rows[0].password);
   
   if(!isMatch){
    req.flash("error", "password salah");
    return res.redirect('/login')
   }
   req.session.user = {
    nama : isregistered.rows[0].nama,
   }
   res.redirect('/project')
}

app.post('/project/delete/:id', async (req, res) => {
  const { id } = req.params;

  await db.query(
    'DELETE FROM myproject WHERE id = $1',
    [id]
  );

  res.redirect('/');
});

app.get('/project/edit/:id', async (req, res) => {
  const { id } = req.params;

  const result = await db.query(
    'SELECT * FROM myproject WHERE id = $1',
    [id]
  );

  res.render('edit', {
    project: result.rows[0]
  });
});

app.post('/project/edit/:id', async (req, res) => {
  const { id } = req.params;
  let { nama, mulai, selesai, deskripsi, teknologi, gambar } = req.body;

  mulai = mulai || null;
  selesai = selesai || null;

  await db.query(
    `UPDATE myproject SET
      nama = $1,
      mulai = $2,
      selesai = $3,
      deskripsi = $4,
      teknologi = $5,
      gambar = $6
     WHERE id = $7`,
    [nama, mulai, selesai, deskripsi, teknologi, gambar, id]
  );

  res.redirect('/');
});



app.listen(3000, () => {
  console.log('Server jalan di port 3000')
})
