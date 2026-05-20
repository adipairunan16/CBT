const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({

    studentName:{
        type:String,
        required:true
    },

    nisn:{
        type:String,
        required:true
    },

    score:{
        type:Number,
        required:true
    },

    total:{
        type:Number,
        required:true
    },

    date:{
        type:Date,
        default:Date.now
    }

});

module.exports = mongoose.model('Result', resultSchema);