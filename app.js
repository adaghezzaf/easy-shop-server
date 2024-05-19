const express = require('express');
const app = express();
const morgan = require('morgan');
const mongoose = require('mongoose');
const cors = require('cors');
const expressJwt = require('express-jwt');

//const secret=process.env.secret;
//nst api = process.env.API_URL;

require('dotenv/config');
const authJwt = require('./helpers/jwt');
const errorHandler = require("./helpers/error-handler");

app.use(cors());
app.options("*", cors());

//middleware
app.use(express.json());
app.use(morgan('tiny'));
app.use('/public/uploads', express.static(__dirname + '/public/uploads'));

//app.use(authJwt());
app.use(
    expressJwt({
       secret:"secret-nice",
       algorithms: ['HS256'],
         isRevoked: isRevoked
     }).unless({
       path: [
          // { url: /\/public\/uploads(.*)/, methods: ['GET', 'OPTIONS'] },
           { url: /\/api\/v1\/products(.*)/, methods: ['GET', 'OPTIONS'] },
           { url: /\/api\/v1\/categories(.*)/, methods: ['GET', 'OPTIONS'] },
          // { url: /\/api\/v1\/orders(.*)/, methods: ['GET', 'OPTIONS', 'POST'] },
           `/api/v1/users/login`,
           `/api/v1/users/register`
           // { url: /(.*)/ },
       ]
   })
);
async function isRevoked(req, payload, done) {
    if (!payload.isAdmin) {
        done(null, true);
    }
    
    done();
    }
app.use(errorHandler);



//route
const productsRouter = require('./routers/products');
const categoriesRouter = require('./routers/categories');
const orderstRouter = require('./routers/orders');
const usersRouter = require('./routers/users');

const api = process.env.API_URL;

app.use(api + '/products/', productsRouter);
app.use(api + '/categories', categoriesRouter);
app.use(api + '/orders/', orderstRouter);
app.use(api + '/users/', usersRouter);

//database
mongoose.connect(process.env.CONNECTION_STRING, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    dbName: 'eshop-database'
})
    .then(() => {

        console.log("database connection is ready...");

    })
    .catch((err) => {

        console.log("err");

    })

//serveur
app.listen(3000,()=>{
   
    console.log("Server is running on port http://localhost:3000");

});
// production
/*var serveur = app.listen(process.env.PORT || 3000, function () {
    var port = server.address().port;
    console.log("Express is working on port" + port)
})*/