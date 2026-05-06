const express = require('express');
const Product = require('../model/product.model');
const router = express.Router();




router.get('/', async (req, res) => {


  try {
        const productList = await Product.find();
        res.status(200).json(productList);
    } catch (err) {
        res.status(500).json({ message: "Error fetching product list", error: err.message });
    }
});


 




router.post('/', async (req, res) => { 
    const newProduct = new Product({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        category: req.body.category,
        image: req.body.image




    });
    newProduct.save().then((product) => {

        if (!product) {

            return res.status(404).json({ message: "Error creating product" });
        }
        else {
            
            res.status(200).json({
    
                success: true,
                product,
                message: "Product created successfully"


            });

        }


    }).catch((err) => { 

        res.status(400).json({

            success: false,
            
            message: "Error creating product",
            error: err


        })




    })





})





router.put('/:id', async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            {
                name: req.body.name,
                description: req.body.description,
                price: req.body.price,
                image: req.body.image,
                images: req.body.images,
                category: req.body.category
            },
            { new: true, runValidators: true }
        );
        if (!updatedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json({
            success: true,
            product: updatedProduct,
            message: "Product updated successfully"
        });
    } catch (err) {
        res.status(400).json({
            success: false,
            error: err.message,
            message: "Product cannot be updated"
        });
    }
});

module.exports = router;

