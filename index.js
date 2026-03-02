import express from 'express';

const host = '0.0.0.0';

const porta = 3002;

const app = express();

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

});