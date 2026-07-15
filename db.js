const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_URI;

const client = new MongoClient(uri);

let db;

async function connectDB(){

    await client.connect();

    db = client.db("cse341-w01-api");

    console.log("MongoDB conectado");
}

function getDB(){
    return db;
}

module.exports = {
    connectDB,
    getDB
};