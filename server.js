const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

let tasks = [
    {
        id: 1,
        title: 'my task',
        done: true
    },
];
// {
//     id: Number,
//     title: String,
//     done: Boolean
// }

app.get("/", (req, res) => {
    res.send(JSON.stringify({name:'Task API', version:'1.0', endpoints:["/tasks"]}))
});

app.get("/health", (req, res) => {
    res.send(JSON.stringify({status:'ok'})).status(200);
});

app.get("/tasks", (req, res) => {
    res.send(JSON.stringify(tasks)).status(200);
});

app.get("/tasks/:id", (req, res) => {
    const id = Number(req.params.id)

    const task = tasks.filter(task => id === Number(task.id));

    if(task.length === 0) res.send(JSON.stringify({error: `task ${id} not found.`})).status(404);

    res.send(JSON.stringify(task)).status(200);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});