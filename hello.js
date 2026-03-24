```javascript
const express = require('express')
const app = express()

app.use(express.json())

let users = []

app.post('/users', (req, res) => {
    const user = {
        id: Date.now(),
        name: req.body.name,
        email: req.body.email
    }

    users.push(user)

    res.send(user)
})

app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id == req.params.id)

    res.send(user)
})

app.put('/users/:id', (req, res) => {
    const user = users.find(u => u.id == req.params.id)

    user.name = req.body.name
    user.email = req.body.email

    res.send(user)
})

app.delete('/users/:id', (req, res) => {
    users = users.filter(u => u.id != req.params.id)

    res.send({ message: "Deleted" })
})

app.listen(3000, () => {
    console.log("Server running on port 3000")
})
```
