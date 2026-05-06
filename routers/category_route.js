const express = require('express');
const router = express.Router();
const category = require('../model/category.model');



router.get('/', async (req, res) => {
    const categoryList = await category.find();
    if (!categoryList) {

return res.status(404).json({ message: "Error  no categories found" });

    }
    else {
        
res.send({categoryList,message:"Categories fetched successfully"});

    }
})
 



router.post('/', async (req, res) => {

    const newCategory = new category({

        name: req.body.name,
        image: req.body.image

    })

    newCategory.save().then((category) => {
        if (!category) {

            return res.status(200).json({ message: "Error creating category" });

        }
        else {
            
            res.status(200).json({

                success: true,
                category,
                message: "Category created successfully"

            })
        }





    }).catch((err) => {

        res.status(201).json({
            message: "Error creating category",
        })
    })



})
    module.exports = router;