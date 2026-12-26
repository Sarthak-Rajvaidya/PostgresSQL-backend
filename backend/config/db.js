const { Pool } = require("pg");

const pool = new Pool({
    host: "localhost",
    port: 5432,
    user: "postgres",
    password: "password",
    database: "my_database",

    max: 10,

    idleTimeoutMillis: 30000,

    connectionTimeoutMillis: 2000
});

module.exports = pool;