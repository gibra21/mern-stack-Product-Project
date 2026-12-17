import express, { Router } from "express"
import mongoose from "mongoose";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../controllers/productController.js";
const router = express.Router()

// getting all products
router.get('/', getProducts)

// creating product
router.post('/', createProduct)


//updating a product
router.put('/:id', updateProduct)
    

// we are destructruing the id from the params 
router.delete('/:id', deleteProduct)





export default router;
