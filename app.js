const express = require('express');

const mongoose = require('./db/mongoose');

const router = require('./Router/router')

const port = process.env.PORT || 3000

const app = express()

app.use(express.json())

app.use(router)


app.listen(port ,()=>{console.log("it is ruuuuuuuuuun")})