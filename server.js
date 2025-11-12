require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

console.log('Mongo URI:', process.env.MONGODB_URI);
const Item = require('./models/item');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGODB_URI);

app.post('/items', async (req, res) => res.json(await Item.create(req.body)));
app.get('/items', async (req, res) => res.json(await Item.find()));
app.put('/items/:id', async (req, res) =>
  res.json(await Item.findByIdAndUpdate(req.params.id, req.body, { new: true }))
);
app.delete('/items/:id', async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});


app.listen(3000, () => {
  console.log('The express app is ready!');
});