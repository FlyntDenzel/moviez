const express = require('express')
const app = express()
const PORT = 5000

app.get('/', (req, res) => {
    res.json({message : "hello world"})
})

app.listen(PORT, (req, res) => {
    console.log(`server running on port ${PORT}`)
})