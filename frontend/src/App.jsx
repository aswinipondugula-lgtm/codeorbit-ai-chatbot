import { useState, useEffect, useRef } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const [messages, setMessages] = useState(() => {
    const savedMessages = localStorage.getItem("chatMessages");
    return savedMessages ? JSON.parse(savedMessages) : [];
  });

  const chatEndRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("chatMessages", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const getTime = () => {
    return new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userText = message;

    const userMessage = {
      sender: "user",
      text: userText,
      time: getTime(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage("");
    setIsTyping(true);

    try {
      const res = await fetch(
        `http://localhost:8000/api/chat?message=${encodeURIComponent(
          userText
        )}`
      );

      const data = await res.json();

      setTimeout(() => {
        const botMessage = {
          sender: "bot",
          text: data.reply,
          time: getTime(),
        };

        setMessages((prev) => [...prev, botMessage]);
        setIsTyping(false);
      }, 1500);
    } catch (error) {
      const botMessage = {
        sender: "bot",
        text: "Backend Error",
        time: getTime(),
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }
  };

  const clearChat = () => {
    localStorage.removeItem("chatMessages");
    setMessages([]);
  };

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "30px auto",
        fontFamily: "Arial",
        backgroundColor: darkMode ? "#1e1e1e" : "#ffffff",
        color: darkMode ? "#ffffff" : "#000000",
        padding: "20px",
        borderRadius: "10px",
      }}
    >
      <h1 style={{ textAlign: "center" }}>🚀 CodeOrbit AI</h1>

      <p
        style={{
          textAlign: "center",
          marginTop: "-10px",
          marginBottom: "20px",
          opacity: 0.8,
        }}
      >
        developed by Aswini...
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "10px",
        }}
      >
        <button onClick={clearChat}>🗑 Clear Chat</button>

        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      <div
        style={{
          height: "450px",
          border: "1px solid gray",
          borderRadius: "10px",
          padding: "10px",
          overflowY: "auto",
        }}
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              textAlign: msg.sender === "user" ? "right" : "left",
              margin: "10px 0",
            }}
          >
            <span
              style={{
                padding: "10px",
                borderRadius: "10px",
                display: "inline-block",
                background:
                  msg.sender === "user"
                    ? "#4da6ff"
                    : darkMode
                      ? "#444"
                      : "#e8e8e8",
                color: darkMode ? "#fff" : "#000",
              }}
            >
              {msg.sender === "user" ? "👤" : "🤖"} {msg.text}
              <div
                style={{
                  fontSize: "11px",
                  marginTop: "5px",
                  opacity: 0.7,
                }}
              >
                {msg.time}
              </div>
            </span>
          </div>
        ))}

        {isTyping && (
          <div style={{ margin: "10px 0" }}>
            <span
              style={{
                padding: "10px",
                borderRadius: "10px",
                background: darkMode ? "#444" : "#e8e8e8",
                display: "inline-block",
              }}
            >
              🤖 Typing...
            </span>
          </div>
        )}

        <div ref={chatEndRef}></div>
      </div>

      <div style={{ marginTop: "10px" }}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
          placeholder="Ask something..."
          style={{
            width: "80%",
            padding: "10px",
          }}
        />

        <button
          onClick={sendMessage}
          style={{
            padding: "10px 20px",
            marginLeft: "10px",
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default App;