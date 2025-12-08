import 'dotenv/config';
import express from 'express';
import { conexao } from './database.js';
import { router } from './routes/routex.js';
import cors from 'cors';

const app = express()

app.use(cors())

app.use(express.json())
app.use(router)

try{
    // conexao.sync({alter: true})
        console.log('Sucesso ao sincronizar com o banco de dados')
}catch(erro){
    console.log('Erro ao sincronizar com o banco de dados', erro)
}

app.listen(3000, () => console.log('Servidor rodando na porta 3000'))






