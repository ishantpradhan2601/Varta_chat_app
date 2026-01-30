const asyncHandler = require("express-async-handler");
const Message = require("../models/messageModel");
const User = require("../models/userModel");
const Chat = require("../models/chatModel");
const { encryptMessage, decryptMessage } = require("../utils/encryption");

// Send Message
const sendMessage = asyncHandler(async (req, res) => {
    const { content, chatId, mediaUrl, mediaType } = req.body;

    if (!chatId || (!content && !mediaUrl)) {
        console.log("Invalid data passed into request");
        return res.sendStatus(400);
    }

    let messageContent = content;
    if (content) {
        messageContent = encryptMessage(content);
    }

    var newMessage = {
        sender: req.user._id,
        content: messageContent,
        chat: chatId,
        mediaUrl: mediaUrl,
        mediaType: mediaType,
        isEncrypted: !!content
    };

    try {
        var message = await Message.create(newMessage);

        message = await message.populate("sender", "name pic");
        message = await message.populate("chat");
        message = await User.populate(message, {
            path: "chat.users",
            select: "name pic email",
        });

        await Chat.findByIdAndUpdate(req.body.chatId, { latestMessage: message });

        // Decrypt for the response so the sender sees it clearly
        if (message.isEncrypted) {
            message.content = decryptMessage(message.content);
        }

        res.json(message);
    } catch (error) {
        res.status(400);
        throw new Error(error.message);
    }
});

// Get all messages for a chat
const allMessages = asyncHandler(async (req, res) => {
    const pageSize = 50;
    const page = Number(req.query.pageNumber) || 1;

    try {
        const messages = await Message.find({ chat: req.params.chatId })
            .populate("sender", "name pic email")
            .populate("chat")
            .sort({ createdAt: -1 })
            .limit(pageSize)
            .skip(pageSize * (page - 1));

        const decryptedMessages = messages.reverse().map(msg => {
            const m = msg.toObject();
            if (m.isEncrypted && m.content) {
                m.content = decryptMessage(m.content);
            }
            return m;
        });

        res.json(decryptedMessages);
    } catch (error) {
        res.status(400);
        throw new Error(error.message);
    }
});

module.exports = { sendMessage, allMessages };
