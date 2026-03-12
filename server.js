const express = require("express"); // Importando express

const app = express(); // Criando o servidor, o servidor será o app

app.use(express.json()); // Middleware fica entre a requisição e a resposta, ele interpreta em formato JSON

// Estrutura: servidor.verbo("caminho", (req, res) => {Função} )
app.get("/", (req, res) => {
    res.send("API de filmes")
})

// req entra no servidor
// res sai do servidor

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`);
    
})

const filmes = [
    {
        id: 1,
        titulo: "Filme 1",
        genero: "Romance"
    },
    {
        id: 2,
        titulo: "Filme 2",
        genero: "Ação"
    },
    {
        id: 3,
        titulo: "Filme 3",
        genero: "Comédia"
    },
    {
        id: 4,
        titulo: "Filme 4",
        genero: "Terror"
    },
    {
        id: 5,
        titulo: "Filme 5",
        genero: "Ficção"
    }
]

// Criando uma rota para chamar filmes
app.get("/filmes", (req, res) => {
    res.json(filmes);
})

// Verbo POST para enviar dados do cliente para o servidor

// app.post("/filmes", (req, res) => {
//     // Criar um novo filme (objeto)

//     const novoFilme = {
//         id: filmes.length + 1, // Gerando um id automático com base no tamanho da array filmes
//         titulo: "A hora do Rush",
//         genero: "Comédia"
//     };

//     filmes.push(novoFilme); // Método para adicionar o filme no final  da array

//     res.json(novoFilme);
// })



// -------- Parâmetros de rota

app.get("/filmes/:id", (req, res) => {

    // Essa variável serve para guardar os id's e também converter a string para um valor numérico
    const idVindoDaUrl = Number(req.params.id);

    const filmeEncontrado = filmes.find(
        (filme) => filme.id === idVindoDaUrl
    )

    // Retornar em json o filme encontrado
    res.json(filmeEncontrado)
    
})

// Cadastrando um novo filme
// app.post("/filmes", (req, res) => {

//     // Adicionar um objeto no final do array Filmes
//     filmes.push(req.body)

//     // Envia uma mensagem confirmando o envio
//     res.send("Filme cadastrado com sucesso!")
    
// })

// ------ POSTAMN é uma ferramenta para testar requisições

app.post("/filmes", (req, res) => {
    
    const novoFilme = {
        id: filmes.length + 1, // id é gerado com base no tamanho da array filmes
        titulo: req.body.titulo,
        genero: req.body.genero,
    }

    filmes.push(novoFilme);

    // res.json(novoFilme);

    res.send(`
        O filme ${novoFilme.titulo} foi cadastrado com sucesso!
        `)
})

// -------------------------------------------------------------------------------

// Banco de Dados fictício de séries

const series = [
    {
        id: 1,
        titulo: "Série 1",
        genero: "Ação"
    },
    {
        id: 2,
        titulo: "Série 2",
        genero: "Aventura"
    },
    {
        id: 3,
        titulo: "Série 3",
        genero: "Comédia"
    }
]

// Criando rotas de séries

app.get("/series", (req, res) => {
    res.json(series)
})

app.post("/series", (req, res) => {
    const novaSerie = {
        id: series.length + 1,
        titulo: req.body.titulo,
        genero: req.body.genero
    }

    series.push(novaSerie);

    res.send(`A série ${novaSerie.titulo} foi cadastrada com sucesso!`)

})

app.get("/series/:id", (req, res) => {
    const id = Number(req.params.id);

    const serieEcnontrada = series.find((serie) => serie.id === id)

    res.json(serieEcnontrada)
})

