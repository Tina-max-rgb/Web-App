import { useState, useEffect } from "react";
import { PricingService } from "./domain/PricingService";
import { motion } from "framer-motion";

const pricingService = new PricingService();

export default function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<number | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);

  useEffect(() => {
    const saved = localStorage.getItem("bttf-history");

    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const handleCalculate = () => {
    const items = input
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

    const total = pricingService.calculate(items);

    setResult(total);

    const updated = [
      ...history,
      `${items.length} items → ${total} €`,
    ];

    setHistory(updated);

    localStorage.setItem(
      "bttf-history",
      JSON.stringify(updated)
    );
  };

  return (
    <div className="container">
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="header">
          <div>
            <h1>⚡ BTTF Pricing Engine</h1>
            <p>Cyberpunk Edition</p>
          </div>

          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Back to the Future 1
Back to the Future 2
La chèvre`}
        />

        <motion.button
          className="calculate-button"
          onClick={handleCalculate}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          CALCULATE
        </motion.button>

        {result !== null && (
          <motion.div
            className="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <h2>{result} €</h2>
          </motion.div>
        )}

        <div className="history">
          <h3>History</h3>

          {history.length === 0 ? (
            <p>No calculations yet</p>
          ) : (
            history.map((entry, index) => (
              <div key={index} className="history-item">
                {entry}
              </div>
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
}