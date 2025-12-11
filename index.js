const express = require('express')
const app = express()
const port = 3000

//req dari client ke server
//res dari server ke client
app.set('view engine', 'hbs');
app.set('views', 'src/views')
app.use("/assets", express.static("src/assets"))


app.get('/index', (req, res) => {
  res.render('index')
})

app.get('/myproject', (req, res) => {
  res.render('myproject')
})

app.get('/detail', (req, res) => {
  res.render('detail')
})

app.get('/day8', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
