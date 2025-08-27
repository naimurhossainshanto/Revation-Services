import { useState } from "react";

const HelplineChat = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [step, setStep] = useState(0); // bot message step

  const predefinedReplies = [
    "Welcome to Dev Roofing! We are the premier roofing and construction company in Dhaka, Bangladesh, serving multiple areas with excellence.",
    "You can reach us at Phone: 000 111 000 111 or Email: info@devroofing.com",
    "Sorry, something went wrong. Please try again later."
  ];

  const sendMessage = () => {
    if (!input) return;

    const userMsg = { role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");

    // Auto bot reply based on step
    setTimeout(() => {
      let botReply;
      if (step < predefinedReplies.length) {
        botReply = predefinedReplies[step];
      } else {
        botReply = "Sorry, something went wrong. Please try again.";
      }

      setMessages(prev => [...prev, { role: "bot", content: botReply }]);
      setStep(prev => prev + 1);
    }, 1000);
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <span
        onClick={() => setOpen(!open)}
        className="fixed bottom-4 right-4 rounded-xl w-18 h-18 flex justify-center items-center shadow-lg text-xl z-50"
      >
        <img src="/images/helpline-2.svg" alt="Bot" className="w-full h-full" />
      </span>

      {/* Chat Box */}
      {open && (
        <div className="fixed bottom-20 right-4 w-80 bg-white shadow-xl rounded-lg flex flex-col overflow-hidden z-50">
          {/* Header */}
          <div className="bg-[#1a237e] text-white p-3 font-bold flex justify-between items-center">
            Helpline Chat
            <span onClick={() => setOpen(false)}>✖</span>
          </div>

          {/* Messages */}
          <div className="flex-1 p-3 overflow-y-auto h-64 space-y-2">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`p-2 rounded-lg ${
                  msg.role === "user"
                    ? "bg-blue-100 text-right self-end"
                    : "bg-gray-100 text-left self-start"
                }`}
              >
                {msg.content}
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="flex border-t p-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-2 py-1 border rounded-l-lg focus:outline-none"
              onKeyDown={(e) => { if(e.key === "Enter") sendMessage() }}
            />
            <span
              onClick={sendMessage}
              className="bg-[#1a237e] text-white px-4 rounded-r-lg hover:bg-blue-700 transition-colors"
            >
              Send
            </span>
          </div>
        </div>
      )}
    </>
  );
};

export default HelplineChat;
