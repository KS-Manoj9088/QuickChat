const router = require("express").Router();
const authMiddleware = require('./../middlewares/authMiddleware');
const Chat = require('./../models/chat');
const message = require("./../models/message");
const Message = require('./../models/message');

router.post('/new-message', authMiddleware, async(req,res)=>{
    try {
        // 1.Store thee message in database i.e in message collection.
        const newMessage = new Message(req.body);
        const savedMessage = await newMessage.save();

        //2. Update the lastMessage in the Chat model Collection

        const currentChat = await Chat.findOneAndUpdate({
            _id : req.body.chatId
        },{
            lastMessage : savedMessage._id,
            $inc : {unreadMessageCount : 1}
        });

        res.status(201).send({
            message : "Message Send",
            success : true,
            lastMessage : savedMessage
        })
  
    } catch (error) {
        res.status(400).send({
            message : error.message,
            success : false
        })
    }
});

router.get('/get-all-messages/:chatId',authMiddleware, async(req,res)=>{
    try {
        
        const allMessages = await Message.find({chatId : req.params.chatId})
        .sort({createdAt : 1});

        res.send({
            message : "Message send succesfully",
            success : true,
            data : allMessages
        })

    } catch (error) {
        res.status(400).send({
            message : error.message,
            success : false
        })
    }
})


module.exports = router;
