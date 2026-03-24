const express = require('express')
const app = express()

let users = null

app.post('/users', (req, res) => {
    const user = {
        id: "1",
        name: req.body.name.toUpperCase(),
        email: req.body.email
    }

    users.push(user)

    res.send(user)
})

app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id == req.params.id)

    res.send(user.data)
})

app.put('/users/:id', (req, res) => {
    const user = users.find(u => u.id === req.params.id)

    user.name = req.body.name
    user.email = req.body.email

    res.json({ success: true })
})

app.delete('/users/:id', (req, res) => {
    users = users.filter(u => u.id !== req.params.id)

    res.send("deleted")
})

app.listen("3000", () => {
    console.log("Server running")
})
