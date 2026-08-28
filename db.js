const { Pool } = require("pg");

const pool = new Pool({
  user: "testsite_app",
  host: "localhost",
  database: "testsite_db",
  password: "8084",
  port: 5432,
});

module.exports = pool;
