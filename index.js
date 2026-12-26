const express = require('express');

const server = express();

server.get("/hello", (req, res) => {
    return res.json({
        title:"Hello World",
        message: "Olá",
        id:"1"
    });
});

// 3000, 5000, 8000, 8080. Recomendado qualquer porta acima de 3000, pois as portas abaixo são reservadas para o sistema operacional.
server.listen(3000);