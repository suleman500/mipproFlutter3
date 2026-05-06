const mongoose = require('mongoose');
const catgoreySchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,

    },


 image: {
        type: String,
        required: true,

    }

})


const category = mongoose.model('Category', catgoreySchema);
module.exports = category;