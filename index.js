const express = require('express');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const {swaggerUi,specs}=require('./swagger');

const app=express();
app.use(bodyParser.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, {
    explorer: true,
    customCss: '.swagger-ui .topbar { display: none }'
}));

app.get('/', (req, res) => {
    res.send({
        status: 0,
        data: Date.now(),
        message: 'Hello, There!'
    });
});
app.use('/auth',authRoutes);
app.use('/users',userRoutes);

app.listen(3001, () => {
    console.log('Server is running on port 3001');
    console.log('Swagger documentation available at: http://localhost:3001/api-docs');
});