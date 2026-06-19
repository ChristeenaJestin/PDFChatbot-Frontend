import { useState } from "react";
import API from "../services/api";
import "../styles/ChatBox.css";

function ChatBox() {
  const [pdfId, setPdfId] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const askQuestion = async () => {
    const res = await API.post("chat/", {
      pdf_id: pdfId,
      question,
    });

    setAnswer(res.data.answer);
  };

  return (
    <div>
      <h3>Chat With PDF</h3>

      <input
        placeholder="PDF ID"
        onChange={(e) =>
          setPdfId(e.target.value)
        }
      />

      <input
        placeholder="Question"
        onChange={(e) =>
          setQuestion(e.target.value)
        }
      />

      <button onClick={askQuestion}>
        Ask
      </button>

      <h4>Answer</h4>

      <p>{answer}</p>
    </div>
  );
}

export default ChatBox;