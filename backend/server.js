import express from "express"; 
import dotenv from "dotenv"
import { connectDB } from "./config.js";
import Product from "./models/productModel.js"
import mongoose from "mongoose";
import productRoutes from "./routes/productRoutes.js"
import path from "path"; 

// allows us to have access to our database
dotenv.config(); 

const app = express(); 
const PORT = process.env.PORT || 3004; 

// middlewares
// allows us to parse through the json body 
// allowsus to parse req. body and accept json data
const __dirname = path.resolve(); 

app.use(express.json())

app.use('/api/products', productRoutes);

// now the dist folder is our static assest
if(process.env.NODE_ENV === "production") {
    // this is saying go under the root and then go to frontend and then go under the dist
    app.use(express.static(path.join(__dirname, "/frontend/dist")))
    // rendering the index.html
    app.get('/{*splat}', (req, res) => {
        res.sendFile(path.resolve(__dirname, 'frontend', 'dist', 'index.html'))
    })
}




app.listen(PORT, () => {
    connectDB();
    console.log(`server starts on local host ${PORT}`)
})


