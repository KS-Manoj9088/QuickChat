const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
    members : {
        type : [
            {type : mongoose.Schema.Types.ObjectId, ref : "users"}  //User._id is of type ObjectId 
        ] // Store id's from "users" collection
    },
    lastMessage : {
        type : mongoose.Schema.Types.ObjectId, ref : "messages"
    },
    unreadMessageCount : {
        type : Number,
        default : 0
    }
},{timestamps : true});

module.exports = mongoose.model("messages", chatSchema);

// Creating a messages collection.

// Chat Schema consists of UserId's of both the members who will chat.
