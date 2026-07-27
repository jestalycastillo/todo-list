const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send(JSON.stringify({name:'Task API', version:'1.0', endpoints:["/tasks"]}))
});

app.get("/health", (req, res) => {
    res.send(JSON.stringify({status:'ok'})).status(200);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});