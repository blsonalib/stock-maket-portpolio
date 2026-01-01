const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express()
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

const uri = 'mongodb://root:example@localhost:27017/stockdb?authSource=admin';


mongoose
.connect(uri)
.then(()=>console.log('MongoDB connected'))
.catch((err)=>{
    console.error("MongoDB connecion error",err);
    process.exit(1);
})

const stockSchema = new mongoose.Schema({
    company:String,
    description:String,
    initial_price:Number,
    price_2002:Number,
    price_2007:Number,
    symbol:String,
})

const Stock = mongoose.model('Stock',stockSchema,'stocks');

const watchlistSchema = new mongoose.Schema({
    stockId: {type:mongoose.Schema.Types.ObjectId,ref:'Stock'},
    addedAt:{type:Date,default:Date.now},
})

const Watchlist = mongoose.model('Watchlist',watchlistSchema);

app.get('/api/stocks',async(req,res)=>{
    try{
        const stocks = await Stock.find();
        res.json(stocks);
    }catch(error){
        res.status(500).json({error:'Internal Server Error'});
    }
})

app.post('/api/stocks', async (req, res) => {
  try {
    // Log the body to debug if needed
    console.log('Incoming body:', req.body);

    // Validate that body exists
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ error: 'Request body is missing or empty' });
    }

    // Destructure fields from request body
    const { company, description, initial_price, price_2002, price_2007, symbol } = req.body;

    // Basic validation
    if (!company || !symbol) {
      return res.status(400).json({ error: 'Company and symbol are required fields' });
    }

    // Create a new Stock document
    const newStock = new Stock({
      company,
      description,
      initial_price,
      price_2002,
      price_2007,
      symbol
    });

    // Save to MongoDB
    await newStock.save();

    // Respond with success
    res.status(201).json({
      message: 'Stock added successfully',
      stock: newStock
    });
  } catch (error) {
    console.error('Error adding stock:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.get('/api/watchlist',async(req,res)=>{
    try {
        const list = await Watchlist.find().populate('stockId');
        res.json(list);
    } catch (error) {
        res.status(500).json({error:'Internal Server Error'});
    }
})

app.post('/api/watchlist',async(req,res)=>{
    try {
        const {stockId} = req.body;
        const exists = await Watchlist.findOne({stockId});
        if(exists) return res.json({messge:'Already in watchlist'});
        const item = new Watchlist({stockId});
        await item.save();
        res.json({message:'Added to watchlist'})
    } catch (error) {
        res.status(500).json({error:'Internal Server Error'}); 
    }
})
app.listen(PORT,()=>{
    console.log(`Server runnig on port ${PORT}`);
})