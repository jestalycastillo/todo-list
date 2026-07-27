const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send(JSON.stringify({message: 'Stage 0: Hello server'})).status(200);
});

app.get("/tasks", (req, res) => {
    
});

app.post("/task/:id", (req, res) => {

});

app.put("/task/:id", (req, res) => {

});

app.delete("/task/:id", (req, res) => {

});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});