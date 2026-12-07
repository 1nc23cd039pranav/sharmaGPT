import "./chatwindow.css";
import Chat from "./chat.jsx";
import { MyContext } from "./MyContext.jsx";
import { useContext } from "react";

function ChatWindow() {
    const {prompt, setPrompt, reply, setReply, currentThreadId} = useContext(MyContext);

    const getreply = async () => {
        const options = {       
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: prompt,
                threadId: currentThreadId
            })
        };
        try {
            const response = await fetch("http://localhost:3000/api/chat", options);
            const res = await response.json();
            console.log(res);
            setReply(res.reply);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className="chatwindow">
            <div className="navbar">
                <span>SharmaGPT &nbsp; <i className="fa-solid fa-chevron-down"></i></span>
                <div className="usericondiv">
                    <span className="usericon"><i className="fa-solid fa-user"></i></span>
                </div>
            </div>

            <Chat></Chat>

            <div className="chatinput">
                <div className="inputbox">
                    <input placeholder= "Ask anything..." 
                        value = {prompt}
                        onChange = {(e) => setPrompt(e.target.value)}
                        onKeyDown = {(e) => e.key === "Enter" ? getreply() : ''} >
                    </input>
                    <div id="submit" onClick={getreply}><i className="fa-solid fa-paper-plane"></i></div>
                </div>
                <p className="info">
                    SharmaGPT can make mistakes. Check important info. See cookie preferences.
                </p>
            </div>
        </div>
    )
}

export default ChatWindow;