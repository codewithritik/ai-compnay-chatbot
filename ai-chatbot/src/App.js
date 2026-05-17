import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Chatbot from "./chatbotContainer.js";
import Upload from "./pages/Upload";
import "./App.css";

function Home() {
  return <div style={{ padding: 20 }}>
    
    Welcome to the Chatbot App!
    click on chatbot icon at bottom right to start chatting
    <br />
    or go to <Link to="/upload">Upload</Link> page to upload a PDF file.
    </div>;
}

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<Upload />} />
      </Routes>
      <Chatbot />
    </div>
  );
}

export default App;
