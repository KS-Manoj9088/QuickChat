const jwt = require("jsonwebtoken");

module.exports = (req,res, next)=>{
    try {
        // Validate the user login with the help of JSon web Token Created.
        const token = req.headers.authorization.split(" ")[1];
        const decodedToken = jwt.verify(token, process.env.SECRET_KEY);  // Verify using the secretkey object created 
        //checks if  {decoded.userId = User._id}

        // we created the jwt token using the User._id property of User Schema
        // For validation we will be using this generated to token -- to maintain user sessions.
        // using jwt.verify() we will decode token and we will check result as {User._id == decodedToken.userId}.

        req.userId = decodedToken.userId;

        next();
    } catch (error) {
        res.send({
            message : error.message,
            success : false
        });
    }
}