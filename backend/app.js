import express from "express"
import products from "./src/models/products.js";

//Ejecutar express (se pone este código para poder ejecutar las librerias de express.)
const app = express();

//Que acepte json desde postman
app.use(express.json())

//Creamos los endpoints
app.use("/api/products", products)

export default app;