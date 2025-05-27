//Import JWT
const jwt = require("jsonwebtoken");

//Token verification
function verifyToken(req,res,next) {
    const token = req.headers.token;
    if(token){
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
            req.user = decoded;
            next();
        } catch (error) {
            res.status(401).json({message: "token is not valid"});
        }
    }
    else{
        res.status(401).json({message: "no token provided"});
    }
}

//Token and Privilege verification
function verifyTokenAndPrivilege(req,res,next){
    verifyToken(req,res, () => {
        if(req.user.id === req.params.id || req.user.isAdmin){
            next();
        }
        else{
            res.status(403).json({message: "action not allowed!"});
        }
    });
}

//Token and is Admin Verification
function verifyTokenAndIsAdmin(req,res,next) {
    verifyToken(req,res, () => {
        if(req.user.isAdmin){
            next();
        }
        else{
            res.status(403).json({message: "action not allowed!"});
        }
    })
}

//export the function
module.exports = {
    verifyToken,
    verifyTokenAndPrivilege,
    verifyTokenAndIsAdmin
}