import { useEffect, useState } from "react";

function Body() {
  const [message, setMessage] = useState("");
  const [customMessage, setCustomMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/greeting")
      .then((res) => res.json())
      .then((data) => {
        console.log("Data from backend:", data);
        setMessage(data.message);
      })
      .catch((err) => console.log("Fetch error:", err));
  }, []);

  const updateMessage = () => {
    setMessage(customMessage);
    setCustomMessage("");
  };

  return (
    <div className="body">
      <h1>{message}</h1>

    

      <input
        type="text"
        placeholder="Enter your greeting"
        value={customMessage}
        onChange={(e) => setCustomMessage(e.target.value)}
      />

      <button onClick={updateMessage}>Update Greeting</button>
    </div>
  );
}

export default Body;