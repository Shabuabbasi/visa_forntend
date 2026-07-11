import React, { useEffect, useState } from "react";
import axios from "axios";
import { MessageCircle, SendHorizonal, X } from "lucide-react";
import { API_URL } from "../config";

const FloatingChatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);

  const toggleChat = () => setOpen(!open);

  const loadHistory = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const { data } = await axios.get(`${API_URL}/api/chatbot/history`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessages(data.messages || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (open) loadHistory();
  }, [open]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!draft.trim()) return;

    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const { data } = await axios.post(
        `${API_URL}/api/chatbot/message`,
        { message: draft },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const nextMessages = data.messages || [];
      setMessages(nextMessages);
      setDraft("");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={toggleChat}
        className="fixed bottom-5 right-5 z-[1001] flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-2xl transition hover:scale-105"
        title="Chat with us"
      >
        <MessageCircle size={18} />
        <span>Ask Assistant</span>
      </button>

      <div
        className={`fixed right-5 z-[1000] flex h-[560px] w-[360px] flex-col overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-2xl transition-all duration-300 ${open ? "top-5 opacity-100" : "-top-[700px] opacity-0"}`}
      >
        <div className="bg-gradient-to-r from-blue-700 to-violet-700 p-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-semibold">Visa Assistant</p>
              <p className="text-sm text-blue-100">24/7 support for your next step</p>
            </div>
            <button onClick={toggleChat} className="rounded-full p-2 transition hover:bg-white/20" aria-label="Close chat">
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto bg-slate-50 p-3">
          {messages.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-4 text-sm text-slate-500">
              Start a conversation with our visa assistant.
            </div>
          )}
          {messages.map((message) => (
            <div key={message._id} className={`mb-2 ${message.role === "user" ? "text-right" : "text-left"}`}>
              <span className={`inline-block max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-6 ${message.role === "user" ? "bg-blue-600 text-white" : "border border-slate-200 bg-white text-slate-700"}`}>
                {message.content}
              </span>
            </div>
          ))}
        </div>
        <form onSubmit={sendMessage} className="flex gap-2 border-t border-slate-200 bg-white p-3">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="flex-1 rounded-full border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
            placeholder="Type your question..."
          />
          <button disabled={loading} className="flex items-center justify-center rounded-full bg-blue-600 px-3 py-2 text-white transition hover:bg-blue-700 disabled:opacity-60">
            {loading ? "..." : <SendHorizonal size={16} />}
          </button>
        </form>
      </div>
    </>
  );
};

export default FloatingChatbot;
