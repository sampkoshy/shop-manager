const { Client } = require('pg');  // ✅ Capital C

const connection = new Client({
  host: 'localhost',
  user: 'postgres',
  port: 5432,
  password: 'Sam@8078',
  database: 'shopmanage'
});

connection.connect()
  .then(() => console.log("✅ Database connected"))
  .catch(err => console.error("❌ Connection error", err.stack));

module.exports = connection;