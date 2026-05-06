const mongoose = require('mongoose');
const { Schema } = mongoose;
const userSchema = new Schema({
    
    email: {
    
        type: String,
        required: true,
        unique: true,
            lowercase: true



    },
    


    password: {
        
        required: true,
        type: String,

    }


})

const usermodel = mongoose.model('User', userSchema);
module.exports = usermodel;