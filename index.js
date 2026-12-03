import dotenv from 'dotenv';
dotenv.config();
import app from './src/config/server.js';

app.listen(process.env.NODE_PORT, function(){
    console.log('Servidor rodando na porta' + process.env.NODE_PORT);
})