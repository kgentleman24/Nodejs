const express = require('express');
const app = express();
const dotenv = require('dotenv');
const Products_local = require('./data/Product.json');
const axios = require('axios');

// local router
const localProductsRouter = require('./Router/localProducts');


dotenv.config({ path: './config/confg.env' });

const { json } = require('express');
app.use(json());
app.use(express.urlencoded({ extended: false }));
app.use('/api/v1/Products', localProductsRouter);

const PORT = process.env.PORT || 3000;

//Get Root Route
app.get('/', (req, res) => {
    res.setHeader('Content-Type', 'text/html');
    res.send('<h1 style="color: blue;">Hello World!</h1>');
});

// //Get Local Products Data
// app.get('/api/v1/Products', (req, res) => {
//     res.setHeader('Content-Type', 'application/json');
//     res.status(200).send(JSON.stringify(Products_local));
// });

// //Post New Product
// app.post('/api/v1/Products', (req, res) => {
//     const payload = req.body;
//     console.log(payload);
//     Products_local.Products.push(payload);   
//     res.setHeader('Content-Type', 'application/json');
//     res.status(201).send(JSON.stringify(Products_local));
// });

// // access northwind database

// const axios_instance = axios.create({
//     baseURL: 'https://services.odata.org/V4/Northwind/Northwind.svc/'
// });
// app.get('/api/v1/Northwind/Products', async (req, res) => {
    // :Mode 1

    // axios.get('https://services.odata.org/V4/Northwind/Northwind.svc/Products')
    // .then((results) => {
    //     // console.log(results);
    //     res.setHeader('Content-Type', 'application/json');
    //     res.status(200).send(JSON.stringify(results.data.value));
    // })

    // :Mode 2
    // axios_instance.get('/Products').then((results) => {
    //     res.setHeader('Content-Type', 'application/json');
    //     res.status(200).send(JSON.stringify(results.data.value));
    // });

//     // :Mode 3
//     try {
//         const results = await axios_instance.get('/Products');
//         res.setHeader('Content-Type', 'application/json');
//         res.status(200).send(JSON.stringify(results.data.value));
//     } catch (error) {
//         console.error(error);
//         res.status(500).send('Internal Server Error');
//     }
// });

// $filter
// app.get('/api/v1/Northwind/Products/:id', async (req, res) => {
    
//     // :Mode 3
//     const ID = req.params.id;
//     const field =ID.match(/\S+(?==)/g)[0];
//     const value = ID.split('=').pop();
//     console.log(field, value);
//     try {
//         const results = await axios_instance.get('/Products', {
//             params: {
//                 $filter: `${field} eq ${value}` 
//             }
//         });
//         console.log(results);
//         res.setHeader('Content-Type', 'application/json');
//         res.status(200).send(JSON.stringify(results.data.value));
//     } catch (error) {
//         console.error(error);
//         res.status(500).send('Internal Server Error');
//     }
// });
    

app.listen(PORT, console.log(`Server is running on port ${PORT} in ${process.env.NODE_ENV} mode`));