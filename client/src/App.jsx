import { useState, useEffect } from "react";
import "./App.css";

const emojis = ["🙂", "😁", "😜", "😡", "😭", "😎"];

function App() {
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("Click the smile 🙂 emoji!");
  const [gameOver, setGameOver] = useState(false);
  const [playerName, setPlayerName] = useState("");
  const [leaderboard, setLeaderboard] = useState([]);

  // when emoji is clicked
  const handleEmojiClick = (emoji) => {
    if (gameOver) return;

    if (emoji === "🙂") {
      setScore(score + 1);
      setMessage("Nice! Keep going 😄");
    } else {
      setGameOver(true);
      setMessage("Oops! Wrong emoji 😢 Game Over!");
    }
  };

  // restart game
  const restartGame = () => {
    setScore(0);
    setGameOver(false);
    setMessage("Click the smile 🙂 emoji!");
  };

  // save score to backend
  const saveScore = async () => {
    if (!playerName) {
      alert("Please enter your name!");
      return;
    }

    await fetch("http://localhost:5000/save-score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ playerName, score }),
    });

    alert("✅ Score saved!");
    fetchScores();
    restartGame();
  };

  // fetch leaderboard
  const fetchScores = async () => {
    const res = await fetch("http://localhost:5000/scores");
    const data = await res.json();
    setLeaderboard(data);
  };

  useEffect(() => {
    fetchScores();
  }, []);

  return (
    <div className="game">
      <h1>😊 Smile Emoji Game</h1>
      <p>{message}</p>
      <h2>Score: {score}</h2>

      <div className="emoji-container">
        {emojis.sort(() => Math.random() - 0.5).map((emoji, i) => (
          <button
            key={i}
            className="emoji-btn"
            onClick={() => handleEmojiClick(emoji)}
          >
            {emoji}
          </button>
        ))}
      </div>

      {gameOver && (
        <div className="save-section">
          <input
            type="text"
            placeholder="Enter your name"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
          />
          <button onClick={saveScore}>💾 Save Score</button>
          <button onClick={restartGame}>🔁 Restart</button>
        </div>
      )}

      <h3>🏆 Leaderboard (Top 5)</h3>
      <ul>
        {leaderboard.map((item) => (
          <li key={item.id}>
            {item.player_name}: {item.score}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
