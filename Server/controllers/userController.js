const router = require('express').Router();
const User = require('../models/user');

const authMiddleware = require('../middlewares/authMiddleware');

// Get details of Current Login User
router.get('/get-logged-user', authMiddleware, async(req,res)=>{
    try {
        const user = await User.findOne({_id : req.userId});
        res.send({
            message : 'User fetched succesfully',
            success : true,
            data : user
        });

    } catch (error) {
        res.status(400).send({
            message : error.message,
            success:falsec
        })
    }

}); // This route should be only accesible to particular users only -- so use auth middleware.

router.get('/allusers',authMiddleware, async(req, res)=>{
    try {
        const userid = req.userId;
        const userData = await User.find({_id : {$ne : userid}});

        if(userData){
            return res.send({
                message : "All Users Data",
                data : userData
            });
        }
    } catch (error) {
        res.status(400).send({
            message : error.message,
            success : false
        })
    }
}
)

module.exports = router;