const mongoose = require('mongoose');

const guruSchema = new mongoose.Schema({

    username:{
        type:String,
        required:true
    },

    password:{
        type:String,
        required:true
    }

});

module.exports = mongoose.model('Guru', guruSchema);