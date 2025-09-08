const router = require('express').Router();
const authMiddleware = require('../middlewares/authMiddleware');
const Chat = require('../models/chat');

router.post('/create-new-chat', authMiddleware, async(req, res)=>{
    try {
        const chat = new Chat(req.body);  // Creating the Chat Object


        const savedChat = await chat.save();  // Save Chat in Db,

        res.status(201).send({
            message : "Chat Created Succesfully",
            success : true,
            data : savedChat
        })
    } catch (error) {
        res.status(400).send({
            message : error.message,
            success : false
        })
    }
});

router.get('/get-all-chats', authMiddleware, async(req, res)=>{
    try {
        const allChats = await Chat.find({members : {$in : req.userId}});

        res.status(200).send({
            message : "Chat Fetched Succesfully",
            success : true,
            data : allChats
        })

    } catch (error) {
        res.status(400).send({
            message : error.message,
            success : false
        })
    }
});




module.exports = router;