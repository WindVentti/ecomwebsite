const express = require('express')
const app = express()
const port = 3000
const cors = require('cors');
app.use(cors());

const mainRoute = require('./Router/product.route');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/', mainRoute);  

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
