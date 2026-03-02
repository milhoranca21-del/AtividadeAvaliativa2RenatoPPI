import express from 'express';

const host = '0.0.0.0';

const porta = 3002;

const app = express();

var listabovinos = [];

app.use(express.urlencoded({extended: true}));

app.listen(porta,host, () => {
    console.log(`Servidor rodando em http://:${host}:${porta}`);
});

app.get ('/',(req,res) => {
    res.write(`
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
        <meta charset="UTF-8">
        <title>Cadastro Bovino</title>
        <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f7f6;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
        }

        .container {
            background: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
            width: 400px;
        }

        h2 {
            text-align: center;
            margin-bottom: 20px;
            color: #2e7d32;
        }

        label {
            font-weight: bold;
            margin-top: 10px;
            display: block;
        }

        input, select {
            width: 100%;
            padding: 8px;
            margin-top: 5px;
            border-radius: 5px;
            border: 1px solid #ccc;
        }

        button {
            margin-top: 20px;
            width: 100%;
            padding: 10px;
            background-color: #2e7d32;
            color: white;
            border: none;
            border-radius: 5px;
            font-size: 16px;
            cursor: pointer;
        }

        
        </style>
        </head>
        <body>

            <div class="container">
                <h2>Cadastro Bovino</h2>

                <form action="#" method="post">

                <label for="identificacao">Número de Identificação</label>
                <input type="text" id="identificacao" name="identificacao">

                <label for="raca">Raça</label>
                <input type="text" id="raca" name="raca">

                <label for="sexo">Sexo</label>
                <select id="sexo" name="sexo">
                    <option value="">Selecione</option>
                    <option value="Macho">Macho</option>
                    <option value="Fêmea">Fêmea</option>
                </select>

                <label for="idade">Idade (em meses)</label>
                <input type="number" id="idade" name="idade" min="0">

                <button type="submit">Cadastrar</button>

                </form>
            </div>

        </body>
        </html>
        `);

        res.end();

});

app.post('/',(req,res) => {

    const identificacao = req.body.identificacao;
    const raca = req.body.raca;
    const sexo = req.body.sexo;
    const idade = req.body.idade;

    listabovinos.push(
        {
            "identificacao" : identificacao,
            "raca" : raca,
            "sexo" : sexo,
            "idade" : idade

        }
    );

    res.redirect("/listabovinos");

});

app.get("/listabovinos", (req, res) => {
    res.write(`
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
        <meta charset="UTF-8">
        <title>Lista de Bovinos</title>
        <style>
            body { font-family: Arial; padding:20px; background:#f4f7f6; }
            h2 { color:#2e7d32; }
            table { border-collapse: collapse; width:100%; background:#fff; }
            th, td { border:1px solid #ccc; padding:8px; text-align:center; }
            th { background:#2e7d32; color:#fff; }
            button { margin-top:15px; padding:8px 12px; background:#2e7d32; color:#fff; border:none; border-radius:4px; cursor:pointer; }
        </style>
    </head>
    <body>
        <h2>Lista de Bovinos</h2>
        <table>
            <tr>
                <th>ID</th>
                <th>Raça</th>
                <th>Sexo</th>
                <th>Idade (meses)</th>
            </tr>
    `);

    for (let i = 0; i < listabovinos.length; i++) {
        res.write(`
            <tr>
                <td>${listabovinos[i].identificacao}</td>
                <td>${listabovinos[i].raca}</td>
                <td>${listabovinos[i].sexo}</td>
                <td>${listabovinos[i].idade}</td>
            </tr>
        `);
    }

    res.write(`
        </table>
        <a href="/"><button>Cadastrar mais</button></a>
    </body>
    </html>
    `);

    res.end();
});