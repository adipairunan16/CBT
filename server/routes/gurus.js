const express = require('express');

const router = express.Router();

router.get('/', (req,res) => {

    res.send('Route Guru Aktif');

});
const Guru = require('../models/Guru');

router.post('/login', async(req,res) => {

    try{

        const guru = await Guru.findOne({

            username:req.body.username

        });

        if(!guru){

            return res.status(404).json({
                message:'Guru tidak ditemukan'
            });

        }

        if(guru.password !== req.body.password){

            return res.status(401).json({
                message:'Password salah'
            });

        }

        res.json({

            message:'Login berhasil',

            guru

        });

    }catch(err){

        res.status(500).json({
            message:err.message
        });

    }

});

module.exports = router;