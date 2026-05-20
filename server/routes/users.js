const express = require('express');

const router = express.Router();

const User = require('../models/User');

router.post('/register', async(req,res) => {

    try{

        const user = new User({

            name:req.body.name,

            nisn:req.body.nisn,

            password:req.body.password

        });

        await user.save();

        res.json({
            message:'User berhasil dibuat'
        });

    }catch(err){

        res.status(500).json({
            message:err.message
        });

    }

});

router.post('/login', async(req,res) => {

    try{

        const user = await User.findOne({

            nisn:req.body.nisn

        });

        if(!user){

            return res.status(404).json({
                message:'User tidak ditemukan'
            });

        }

        if(user.password !== req.body.password){

            return res.status(401).json({
                message:'Password salah'
            });

        }

        res.json({

            message:'Login berhasil',

            user

        });

    }catch(err){

        res.status(500).json({
            message:err.message
        });

    }

});

module.exports = router;