import './App.css'
import Sidebar from "./sidebar.jsx";
import ChatWindow from "./chatwindow.jsx";
import { MyContext } from "./MyContext.jsx";
import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState(null);
  const [currentThreadId, setCurrentThreadId] = useState(uuidv4());

  const providerValues = {
    prompt, setPrompt,
    reply, setReply,
    currentThreadId, setCurrentThreadId
  };

  return (
    <div className="app">
      <MyContext.Provider value={providerValues}>
      <Sidebar></Sidebar>
      <ChatWindow></ChatWindow>
      </MyContext.Provider>
    </div>
  )
}

export default App
