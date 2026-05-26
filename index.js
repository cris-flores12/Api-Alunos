const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Api de alunos rodando com sucesso')
});

app.listen(3000, () => {
    console.log('servidor 1 rodando em https://localhost.3000')
});
