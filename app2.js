const express =require('express');
const app = express();
const morgan=require('morgan');
const mongoose=require('mongoose');
const cors = require('cors');
require('dotenv/config');



app.use(cors());
app.options("*",cors());

app.use(express.json());
app.use(morgan('tiny'));
const api=process.env.API_URL;


const productSchema=mongoose.Schema({
    name:String,
    image:String,
    countInStock:{
            type:Number,
            required:true
        }
})
const Product=mongoose.model('Product',productSchema);


app.get('/${api}/products', async (req,res)=>{
    const productList= await Product.find();
    if (!productList){
        res.status(500).json({success:false})
    }
    res.send(productList);
})
app.post('${api}/products',(req,res)=>{
    const product=new Product({
        name:req.body.name,
        image:req.body.image,
        countInStock: req.body.countInStock
    })


product.save().then((createdProduct=>{
    res.status(201).json(createdProduct)
 }) ).catch((err)=>{
      res.status(500).json({
        error:err,
        success:false
      })  
 })
})
//database
mongoose.connect(process.env.CONNECTION_STRING,{
    useNewUrlParser : true ,
    useUnifiedTopology:true,
    dbName:'eshop-database'
})

.then(()=>{
   
    console.log("database connection is ready...");

})
.catch((err)=>{
   
    console.log("err");

})
//serveur
app.listen(3000,()=>{
   
    console.log("Server is running on port http://localhost:3000");

});