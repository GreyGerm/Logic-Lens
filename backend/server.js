require('dotenv').config();
const express = require('express');
const cors = require('cors');
const ApiRouter = require('./src/routes/api.js');

const app = express();
const port = process.env.PORT || 8000;

app.use(cors({
    origin: '*',
    methods: ['GET','POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type','Authorization'],
    credentials: true,
}));
app.use(express.json())

// Rutas
app.use('/api', ApiRouter);

app.get('/',(req,res)=>{
    res.send('La API está funcionando está funcionando correctamente.');
});

app.listen(port, ()=>{console.log(`Server is running at http://localhost:${port}`);
});