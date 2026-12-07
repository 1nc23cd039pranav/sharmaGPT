import express from "express";
import Thread from "../models/thread.js";
import geminiApiResponse from "../utils/gemini.js";

//import express router
const router = express.Router();

//test route to create a new thread
router.post("/test", async (req, res) => {
    try{
        const thread = new Thread({
            threadId: "123456789",
            title: "Test Thread"
        });
        const response = await thread.save();
        res.send(response);
    }catch(err){
        console.log(err);
        res.status(500).json({ error: "Error creating thread" });
    }
});

//get route
router.get("/thread", async (req, res) => {
    try{
        const threads = await Thread.find({}).sort({updatedAt: -1}); //descending order of threads
        res.json(threads);
    }catch(err){
        console.log(err);
        res.status(500).json({ error: "Error fetching threads" });
    }
});

//get route for a specific thread
router.get("/thread/:threadId", async (req, res) => {
    const {threadId} = req.params;
    try{
        const thread = await Thread.findOne({threadId});
        if(!thread){
            return res.status(404).json({ error: "Thread not found" });
        }
        res.json(thread);
    }catch(err){
        console.log(err);
        res.status(500).json({ error: "Error fetching thread" });
    }
});

//delete route for a specific thread
router.delete("/thread/:threadId", async (req, res) => {
    const {threadId} = req.params;
    try{
        const thread = await Thread.findOneAndDelete({threadId});
        if(!thread){
            return res.status(404).json({ error: "Thread not found" });
        }
        res.status(200).json({ message: "Thread deleted successfully" });
    }catch(err){
        console.log(err);
        res.status(500).json({ error: "Error deleting thread" });
    }
});

//post route for a specific thread
router.post("/chat", async (req, res) => {
    const { threadId, message } = req.body;
    if (!threadId || !message) {
        return res.status(400).json({ error: "threadId and message are required" });
    }
    try{
        let thread = await Thread.findOne({threadId});
        if(!thread){
            //create a new thread if it doesn't exist
            thread = new Thread({
                threadId,
                title: message,
                messages: [{role: "user", content: message}]
            });
        }else{
            thread.messages.push({role: "user", content: message});
        }
        const assistantReply = await geminiApiResponse(message);
        if(!assistantReply){
            return res.status(502).json({ error: "Error getting response from Gemini API" });
        }

        thread.messages.push({role: "assistant", content: assistantReply});
        thread.updatedAt = Date.now();
        await thread.save();
        res.json({reply : assistantReply});
    }catch(err){
        console.log(err);
        res.status(500).json({ error: err.message });
    }
    
});

export default router;