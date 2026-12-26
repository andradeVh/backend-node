const express = require('express');

const server = express();

// Valores opcionais enviados na URL, usando pares de chave-valor.
// http://localhost:3000/hello?nome=Felipe&idade=21
// Query params = ?nome=Felipe&idade=21


// Valores variáveis que fazem parte do caminho da URL, sendo assim, valores obrigatórios!
// http://localhost:3000/hello/Felipe
// Route params = /hello/:nome

server.get("/hello", (req, res) => {
    const { nome, idade} = req.query;

    return res.json({
        title:"Hello World",
        message: `Olá ${nome}`,
        idade: idade
    });
});

server.get("/hello/:nome", (req, res) => {
    const nome = req.params.nome;
    
    return res.json({
        title:"Hello World",
        message: `Olá ${nome}`
    });
})

// 3000, 5000, 8000, 8080. Recomendado qualquer porta acima de 3000, pois as portas abaixo são reservadas para o sistema operacional.
server.listen(3000);