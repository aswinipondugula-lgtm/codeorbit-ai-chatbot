const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/", (req, res) => {
    res.json({
        message: "Backend Connected Successfully 🚀",
    });
});

app.get("/api/chat", (req, res) => {
    const msg = (req.query.message || "").toLowerCase();

    let reply = "";

    if (msg.includes("hello")) {
        reply = "Hello Bro 👋";
    } else if (msg.includes("hi")) {
        reply = "Hi Bro 😎";
    } else if (msg.includes("how are you")) {
        reply = "I'm fine 😊";
    } else if (msg.includes("name")) {
        reply = "My name is CodeOrbit AI 🚀";
    } else if (msg.includes("python")) {
        reply = "Python is a powerful programming language 🐍";
    } else if (msg.includes("react")) {
        reply = "React is a frontend library ⚛️";
    } else if (msg.includes("javascript")) {
        reply = "JavaScript powers web applications 💻";
    } else if (msg.includes("bye")) {
        reply = "Bye Bro 👋";
    } else {
        reply = `You said: ${req.query.message}`;
    }

    res.json({
        reply: reply,
    });
});

app.listen(8000, () => {
    console.log("Server running on port 8000");
});