const { Pool } = require("pg");
require("dotenv").config();

const usersDB = new Pool({
    connectionString: process.env.USERS_DB_URL
});

const ordersDB = new Pool({
    connectionString: process.env.ORDERS_DB_URL
});

const paymentsDB = new Pool({
    connectionString: process.env.PAYMENTS_DB_URL
});

const productsDB = new Pool({
    connectionString: process.env.PRODUCTS_DB_URL
});

module.exports = {
    usersDB,
    ordersDB,
    paymentsDB,
    productsDB
};