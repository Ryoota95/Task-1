const express = require('express')
const app = express()
const port = 3000

//req dari client ke server
//res dari server ke client
app.get('/day8', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
