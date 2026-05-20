const express = require('express');

const router = express.Router();

const Result = require('../models/Result');

/* SIMPAN HASIL */

router.post('/add', async(req,res) => {

    try{

        const result = new Result({

            studentName:req.body.studentName,

            nisn:req.body.nisn,

            score:req.body.score,

            total:req.body.total

        });

        await result.save();

        res.json({

            message:'Hasil berhasil disimpan'

        });

    }catch(err){

        res.status(500).json({

            message:err.message

        });

    }

});

/* AMBIL HASIL */

router.get('/', async(req,res) => {

    try{

        const results = await Result.find()
        .sort({score:-1});

        res.json(results);

    }catch(err){

        res.status(500).json({

            message:err.message

        });

    }

});

module.exports = router;