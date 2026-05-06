const express = require('express');
const router = express.Router();
const user = require('../model/user_model');



router.post('/', async (req, res) => { 

    const newUser = new user({

        email: req.body.email,
        password: req.body.password


    });
    newUser.save().then((user) => {
        
        res.status(200).json(user);

    }).catch((err) => {

        res.status(201).json({
           messge:"Error creating user",


        });


    });

})

router.get('/', async (req, res) => { 
    const users = await user.find();
    res.status(200).json(users);
})

module.exports = router;