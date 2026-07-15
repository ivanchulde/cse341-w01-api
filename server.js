const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");
require("dotenv").config();


const app = express();

app.use(cors());
app.use(express.json());


const uri = process.env.MONGODB_URI;

const client = new MongoClient(uri);

let db;


// Conectar a MongoDB
async function connectDB() {

    await client.connect();

    db = client.db("cse341-w01-api");

    console.log("MongoDB conectado");

}

connectDB();



app.get("/", (req, res) => {
    res.send("Welcome to my CSE341 API");
});



app.get("/professional", async (req, res) => {

    try {

        const professional = await db
            .collection("professional")
            .findOne();


        res.status(200).json(professional);


    } catch(error) {

        res.status(500).json({
            error: error.message
        });

    }

});



const PORT = 8080;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});