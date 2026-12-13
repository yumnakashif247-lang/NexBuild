
import { useState } from "react";
import { MessageCircle, X, Send, Bot } from "lucide-react";
import api from "../services/api";
import "./Chatbot.css";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! Welcome to NexBuild. I'm your AI assistant. How can I help you today?"
    }
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (event) => {
    event.preventDefault();

    const text = message.trim();

    if (!text || loading) return;

    const updatedMessages = [
      ...messages,
      { role: "user", content: text }
    ];

    setMessages(updatedMessages);
    setMessage("");
    setLoading(true);

    try {
      const response = await api.post("/chatbot", {
        messages: updatedMessages
          .filter((item) => item.role === "user" || item.role === "assistant")
          .slice(1)
      });

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: response.data.reply
        }
      ]);
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            error.response?.data?.message ||
            "Sorry, I am unable to connect right now. Please try again."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="nexbot-container">
      {isOpen && (
        <div className="nexbot-window">
          <div className="nexbot-header">
            <div className="nexbot-heading">
              <div className="nexbot-avatar">
                <Bot size={23} />
              </div>

              <div>
                <h3>NexBuild Assistant</h3>
                <span>AI-powered support</span>
              </div>
            </div>

            <button
              className="nexbot-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              <X size={21} />
            </button>
          </div>

          <div className="nexbot-messages">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`nexbot-message ${
                  item.role === "user" ? "user-message" : "bot-message"
                }`}
              >
                {item.content}
              </div>
            ))}

            {loading && (
              <div className="nexbot-message bot-message">
                <span className="nexbot-typing">Thinking...</span>
              </div>
            )}
          </div>

          <form className="nexbot-input-area" onSubmit={sendMessage}>
            <input
              type="text"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Ask me anything..."
              maxLength={1200}
              disabled={loading}
            />

            <button
              type="submit"
              disabled={!message.trim() || loading}
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </form>

          <div className="nexbot-footer">
            Powered by AI · NexBuild
          </div>
        </div>
      )}

      <button
        className="nexbot-toggle"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
      >
        {isOpen ? <X size={25} /> : <MessageCircle size={25} />}
      </button>
    </div>
  );
}
