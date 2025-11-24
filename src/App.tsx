import React, { useState, useEffect } from "react";
import type { BetHistoryItem } from "./types";
import Header from "./components/Header";
import BettingForm from "./components/BettingForm";
import ResultsDisplay from "./components/ResultsDisplay";
import BetHistoryList from "./components/BetHistoryList";

const App: React.FC = () => {
  const MAX_HISTORY_ITEMS = 5;

  const [stake, setStake] = useState<string>("");
  const [odds, setOdds] = useState<string>("");
  const [gameType, setGameType] = useState<string>("");
  const [history, setHistory] = useState<BetHistoryItem[]>(() => {
    const savedHistory = localStorage.getItem("betHistory");
    if (savedHistory) {
      try {
        return JSON.parse(savedHistory);
      } catch (e) {
        console.error("Failed to parse history", e);
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("betHistory", JSON.stringify(history));
  }, [history]);

  const calculatePayout = (s: number, o: number) => s * o;
  const calculateProfit = (s: number, o: number) => s * (o - 1);

  const currentStake = parseFloat(stake) || 0;
  const currentOdds = parseFloat(odds) || 0;

  const currentPayout =
    currentStake > 0 && currentOdds > 1
      ? calculatePayout(currentStake, currentOdds)
      : 0;
  const currentProfit =
    currentStake > 0 && currentOdds > 1
      ? calculateProfit(currentStake, currentOdds)
      : 0;

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stake || !odds || !gameType) return;

    const s = parseFloat(stake);
    const o = parseFloat(odds);

    if (isNaN(s) || isNaN(o)) return;

    const newEntry: BetHistoryItem = {
      id: crypto.randomUUID(),
      stake: s,
      odds: o,
      gameType,
      payout: calculatePayout(s, o),
      profit: calculateProfit(s, o),
      timestamp: Date.now(),
    };

    setHistory((prev) => {
      const newHistory = [...prev, newEntry];

      if (newHistory.length > MAX_HISTORY_ITEMS) {
        return newHistory.slice(-MAX_HISTORY_ITEMS);
      }

      return newHistory;
    });
  };

  const handleDelete = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const clearAllHistory = () => {
    if (confirm("Are you sure you want to clear all history?")) {
      setHistory([]);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#0d2818] text-[#e0e0e0] p-5 font-sans">
      <div className="max-w-[800px] mx-auto">
        <Header />

        <div className="bg-linear-to-br from-[#1a1a1a] to-[#0f0f0f] rounded-xl p-[30px] mb-[30px] shadow-[0_10px_40px_rgba(0,0,0,0.8)] border border-[rgba(255,215,0,0.2)]">
          <BettingForm
            stake={stake}
            setStake={setStake}
            odds={odds}
            setOdds={setOdds}
            gameType={gameType}
            setGameType={setGameType}
            onCalculate={handleCalculate}
          />

          <ResultsDisplay payout={currentPayout} profit={currentProfit} />
        </div>

        <BetHistoryList
          history={history}
          onDelete={handleDelete}
          onClearAll={clearAllHistory}
        />
      </div>
    </div>
  );
};

export default App;
