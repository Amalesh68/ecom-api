const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
    title:{
        required:true,
        type: String
    }
})
module.exports = mongoose.model('Category',categorySchema);