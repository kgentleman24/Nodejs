const axios = require('axios');
const instance = axios.create({
    baseURL: 'https://services.odata.org/V4/Northwind/Northwind.svc/'
});
module.exports = instance;