const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

require('dotenv').config();

const questionRoutes = require('./routes/questions');
const userRoutes = require('./routes/users');
const guruRoutes = require('./routes/gurus');
const resultRoutes = require('./routes/results');
const app = express();

app.use(cors());

app.use(express.json());

app.use(express.static('public'));
app.use('/api/gurus', guruRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/results', resultRoutes);
app.use('/api/users', userRoutes);

mongoose.connect(process.env.MONGO_URI)
.then(() => {

    console.log('MongoDB Connected');

})
.catch((err) => {

    console.log(err);

});

app.get('/', (req,res) => {

    res.send('CBT TKJ SERVER RUNNING');

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log('Server running on port ' + PORT);

});