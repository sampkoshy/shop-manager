const express = require ('express');
const database = require('./database');
const connection = require('./database');

const app = express();

// Middleware
app.use(express.json());   // ✅ Parses JSON bodies
app.use(express.urlencoded({ extended: true })); // ✅ Parses form data

// app.get('/page', function( req, res){
//     res.send ("hello world")
// })



app.post('/shoplist', async (req, res) => {
    const { shop_name, owner_name, shop_address, location } = req.body;
  
    const insert_query = `
      INSERT INTO shoplist (shop_name ,owner_name,shop_address , location )
     
      VALUES ($1, $2, $3, $4 )
      RETURNING *;
    `;
  
    try {
      const result = await connection.query(insert_query, [
        shop_name ,owner_name,shop_address , location 
      ]);
  
      console.log("✅ Data inserted:", result.rows[0]);
      res.status(201).json(result.rows[0]); // send back the inserted row
    } catch (err) {
      console.error("❌ Insert error:", err.message);
      console.log("📦 Incoming body:", req.body);
      res.status(500).send("Error inserting data");
    }
  });


  app.get('/showshoplist', (req, res) => {
    const fetchQuery = "SELECT * FROM shoplist ORDER BY id ASC";
  
    connection.query(fetchQuery, (err, result) => {
      if (err) {
        console.error("❌ Fetch error:", err.message);
        res.status(500).send("Error fetching data");
      } else {
        console.log("✅ Shops fetched:", result.rows);
        res.json(result.rows);  // send rows to Postman
      }
    });

  });
  app.get('/shoplistid/:id', (req, res) => {
    const id = req.params.id;
  
    const fetch_query_id = "SELECT * FROM shoplist WHERE id = $1";
  
    connection.query(fetch_query_id, [id], (err, result) => {
      if (err) {
        res.status(500).send(err);  // send error
      } else {
        res.status(200).json(result.rows); // ✅ return only rows
      }
    });
  });
  
  app.put('/updateshowlistid/:id', (req, res) => {
    const id = req.params.id;
    const { shop_name, owner_name, shop_address, location } = req.body; // ✅ extract values
  
    const update_query_id = `
      UPDATE shoplist
      SET shop_name = $1, 
          owner_name = $2, 
          shop_address = $3, 
          location = $4
      WHERE id = $5
      RETURNING *;
    `;
  
    connection.query(update_query_id, [shop_name, owner_name, shop_address, location, id], (err, result) => {
      if (err) {
        res.status(500).send(err);  // ❌ error
      } else if (result.rows.length === 0) {
        res.status(404).send("❌ Shop not found"); // if no row updated
      } else {
        res.status(200).json(result.rows[0]); // ✅ return updated row
      }
    });
  });
  
app.listen(3000);