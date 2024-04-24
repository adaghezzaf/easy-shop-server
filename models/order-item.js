const mongoose=require('mongoose');

const orderItemSchema=mongoose.Schema({
    
    quantite:{
        type:Number,
        require:true
    },
    product:{
        type:mongoose.Types.ObjectId ,
         ref:'Product',//ref is the reference to another model in this case Product Model
         require:true
    }
});

exports.OrderItem=mongoose.model('OrderItem',orderItemSchema);
