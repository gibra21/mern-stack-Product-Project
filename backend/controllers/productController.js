import mongoose from "mongoose";

import Product from "../models/productModel.js"; 

export async function getProducts(req, res) {
     //always use try catch block for async
    // getting all products by using the keyword await and using the model Producs.find({}) to get all of them
   try {
    // this variable stores all the products that are in the mongoose databse
    const getProduct = await Product.find({}); 
    // use data: to be shown all the data and be shown all the products that have been created
    res.status(200).json({success: true, data: getProduct})
   } catch (error) {
    res.status(500).json({success: false, message: "could not get all products"})
   }
}


export async function createProduct(req,res){
      // user will send this data
    // what we extract from the json body 
    const product = req.body
    if(!product.name || !product.price || !product.image){
        return res.status(400).json({success: false, message: "Please provide all fields"})
    }
    // creating a new product
    // Product comes from the productmodel we just created
    // then we pass in the product body we just got from user, has name, price and image
    const newProduct = new Product(product)

    try {
        await newProduct.save()
        res.status(201).json({success: true, data: newProduct})
    } catch (error) {
        console.error('Error creating product:', error)
        res.status(500).json({success: false, message: error.message})
        
    }
}

export async function updateProduct(req,res){
    // have to destrucutre the id from the params so db knows which one is being updated
    const {id} = req.params
    // this will be the fields name, image and price, whatever the user wnats to update
    const product = req.body
    // basically saying if id is not valid or not found in the mongoose db, we return a 404 error
    if(!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({success: false, message: "invalid product id"})
    }
    // always use a try and catch for async end points
    try {
        // this variables stores the updates the user has made, we pass in the id and then the product which is what the user has updated 
      const updatedProduct = await Product.findByIdAndUpdate(id, product, {
        new: true,
        runValidators: true,
      })
      if (!updatedProduct) {
        return res.status(404).json({success: false, message: "product not found"})
      }
      res.status(200).json({success: true, message: 'Product has been updated', data: updatedProduct})
        
    } catch (error) {
        res.status(500).json({success: false, message: "server error"})
    }
}

export async function deleteProduct(req,res){
       const {id} = req.params 

    // basically saying if id is not valid or not found in the mongoose db, we return a 404 error
    if(!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({success: false, message: "invalid product id"})
    }

    try {
        await Product.findByIdAndDelete(id); 
        res.status(200).json({success: true, message: 'Product deleted'})
    } catch (error) {
        res.status(500).json({success: false, message: 'server error'})
    }
}
