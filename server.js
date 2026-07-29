const express = require('express');
const fs = require('fs');
const yaml = require('js-yaml');
const Database = require('better-sqlite3');

const db = new Database('tasks.db');

const schema = fs.readFileSync('tasks.sql', 'utf-8');
db.exec(schema);

const swaggerUi = require('swagger-ui-express');
const swaggerDocument = yaml.load(fs.readFileSync('openapi.yaml', 'utf8'));

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// let tasks = [
//     {
//         id: 1,
//         title: 'my task',
//         done: true
//     },
// ];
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
    const tasks = db.prepare("SELECT * FROM tasks").get();
    res.send(JSON.stringify(tasks)).status(200);
});

app.get("/tasks/:id", (req, res) => {
    const id = Number(req.params.id)

    const task = db.prepare(`SELECT * FROM tasks WHERE id = ?`).get(id);

    if(!task) res.send(JSON.stringify({error: `task ${id} not found.`})).status(404);

    res.send(JSON.stringify(task)).status(200);
});

app.post("/tasks", (req, res) => {
    const newTask = req.body;

    if(String(newTask.title) === "") res.send(JSON.stringify({message: 'Bad Request'})).status(400);

    db.prepare('INSERT INTO tasks(title) VALUES (?)').run(newTask.title);

    res.send(JSON.stringify({message: 'Created'})).status(201);
});

app.put("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    const updatedTask = req.body;

    const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
    if (!task) {
        return res.status(404).json({ message: 'Task not found' });
    }

    db.prepare('UPDATE tasks SET title = ?, done = ? WHERE id = ?').run(updatedTask.title, updatedTask.done ? 1: 0, id);

    res.send(JSON.stringify({message: 'Updated'})).status(201);
});

app.delete("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
    if (!task) {
        return res.status(404).json({ message: 'Task not found' });
    }
    
    db.prepare('DELETE FROM tasks WHERE id = ?').run(id);

    res.send(JSON.stringify({message: 'Deleted'})).status(201);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});