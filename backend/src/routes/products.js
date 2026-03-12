import express from "express"
import productsController from "../controller/productsController.js";
import { model } from "mongoose";
import products from "../models/products";
import app from "../../app";

//Router() nos ayuda a colocar los métodos
//que tendrá mi endpoint

const router = express.Router();

router.route("/")
.get(productsController.getProducts)
.post(productsController.insertProduct)

router.route("/:id")
.put(productsController.updateProducts)
.delete(productsController.deleteProductsc)

export default router;