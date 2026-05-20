const express = require('express');

const router = express.Router();

const Question = require('../models/Question');

router.get('/', async(req,res) => {

    try{

        const questions = await Question.find();

        res.json(questions);

    }catch(err){

        res.status(500).json({
            message:err.message
        });

    }

});

router.post('/add', async(req,res) => {

    try{

        const newQuestion = new Question({

            question:req.body.question,

            options:req.body.options,

            answer:req.body.answer

        });

        await newQuestion.save();

        res.json({
            message:'Soal berhasil ditambahkan'
        });

    }catch(err){

        res.status(500).json({
            message:err.message
        });

    }

});

module.exports = router;