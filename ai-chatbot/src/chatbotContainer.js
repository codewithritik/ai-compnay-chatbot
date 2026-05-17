// Chatbot.jsx
import React, { useState, useRef, useEffect } from "react";
import { Button, Input, Card, Typography, FloatButton, Avatar } from "antd";
import {
  SendOutlined,
  MessageOutlined,
  RobotFilled,
  UserOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import ReactMarkdown from "react-markdown";
import axios from "axios";

const chatBotIcon = window.location.origin + "/chatboticon.png";

const { Text } = Typography;

export default function Chatbot() {
  const [visible, setVisible] = useState(false);
  const [chatHistory, setChatHistory] = useState([
    { sender: "bot", text: "Hey there 👋\nHow can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);
  const [threadId] = useState(Date.now().toString(36) + Math.random().toString(36).substring(2, 8));


  const toggleChat = () => setVisible((v) => !v);

  const handleSend = async () => {
    if (!input.trim()) return;
    const newMessage = { sender: "user", text: input };
    setChatHistory((prev) => [...prev, newMessage]);
    setLoading(true);

    try {
      // Replace with your backend
      const res = await axios.post("http://localhost:5000/api/chat", {
        message: input,
        threadId: threadId
      });
      const answer = res.data.message || "I'm not sure, can you rephrase?";
      setChatHistory((prev) => [...prev, { sender: "bot", text: answer }]);
    } catch (err) {
      setChatHistory((prev) => [
        ...prev,
        { sender: "bot", text: "Sorry, something went wrong!" },
      ]);
    }

    setInput("");
    setLoading(false);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  return (
    <>
      <FloatButton
        icon={!visible ? <MessageOutlined /> : <CloseOutlined />}
        open={visible}
        type="primary"
        onClick={toggleChat}
        tooltip={!visible ? <div>Chat with us</div> : <div>Close</div>}
        trigger="click"
        style={{ insetInlineEnd: 24 }}
      />

      {visible && (
        <div className="chatbot-popup">
          <div className="chatbot-header">
            <Avatar icon={<RobotFilled />} style={{ background: "#7c4dff" }} />
            <Text strong style={{ color: "white", marginLeft: 8 }}>
              Chatbot
            </Text>
            <Button
              type="text"
              size="small"
              style={{ color: "white", marginLeft: "auto" }}
              onClick={toggleChat}
            >
              ⬇
            </Button>
          </div>

          <div className="chatbot-body">
            {chatHistory.map((msg, idx) => (
              <div
                key={idx}
                className={`chat-bubble ${
                  msg.sender === "user" ? "user" : "bot"
                }`}
              >
                {msg.sender === "bot" && (
                  <Avatar
                    size="small"
                    icon={<RobotFilled />}
                    style={{ background: "#7c4dff" }}
                  />
                )}
                <Card
                  size="small"
                  bordered={false}
                  className={`chat-card ${msg.sender}`}
                >
                  <ReactMarkdown>{msg.text}</ReactMarkdown>
                </Card>
              </div>
            ))}
            {loading && (
              <div className="chat-bubble bot">
                <Avatar
                  size="small"
                  icon={<RobotFilled />}
                  style={{ background: "#7c4dff" }}
                />
                <Card size="small" bordered={false} className="chat-card bot">
                  Thinking...
                </Card>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="chatbot-input">
            <Input
              placeholder="Message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onPressEnter={handleSend}
              disabled={loading}
            />
            <Button
              type="primary"
              icon={<SendOutlined />}
              onClick={handleSend}
              loading={loading}
              style={{ marginLeft: 8 }}
            />
          </div>
        </div>
      )}
    </>
  );
}

//           <img src={chatBotIcon} alt="image" className="chatBotIconImg" onClick={

//           } />
//         </div>
//       )}
//     </div>
//   );
// };

// export default ChatBotUI;
