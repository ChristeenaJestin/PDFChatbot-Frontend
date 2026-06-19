import { useEffect, useState } from "react";
import API from "../services/api";
import "../styles/ChatHistory.css";
function ChatHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const res = await API.get(
      "chat-history/"
    );

    setHistory(res.data);
  };

  return (
    <div>
      <h3>History</h3>

      {history.map((chat) => (
        <div key={chat.id}>
          {chat.title}
        </div>
      ))}
    </div>
  );
}

export default ChatHistory;