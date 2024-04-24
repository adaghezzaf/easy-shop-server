const {expressJwt}=require('express-jwt');

function authjwt(){

  const secret=process.env.secret;
  const api = process.env.API_URL;

 return expressJwt({
    secret:"secret-nice",
    algorithms: ['HS256'],
      isRevoked: isRevoked
  }).unless({
    path: [
       // { url: /\/public\/uploads(.*)/, methods: ['GET', 'OPTIONS'] },
        { url: /\/api\/v1\/products(.*)/, methods: ['GET', 'OPTIONS'] },
        { url: /\/api\/v1\/categories(.*)/, methods: ['GET', 'OPTIONS'] },
       // { url: /\/api\/v1\/orders(.*)/, methods: ['GET', 'OPTIONS', 'POST'] },
        `/api/v/users/login`,
        `/api/v/users/register`
        // { url: /(.*)/ },
    ]
});

}

async function isRevoked(req, payload, done) {
if (!payload.isAdmin) {
    done(null, true);
}

done();
}
module.exports=authjwt;