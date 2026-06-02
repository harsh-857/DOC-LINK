const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    users: Array, // [senderId, receiverId]
    message: {
        text: { type: String, required: true }
    }
}, { timestamps: true });

module.exports = mongoose.model("Message", MessageSchema);
