const mongoose = require('mongoose');
require('dotenv/config');

const  connectDB = async () => { 

    try {
    
        await mongoose.connect(process.env.MONGO_URL);
        console.log('MongoDB Connected successfully');




    }
    catch (err) {
        console.error("error connecting to MongoDB", err);
    }




};

module.exports = connectDB;