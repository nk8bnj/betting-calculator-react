import React from "react";

interface Props {
  stake: string;
  setStake: (value: string) => void;
  odds: string;
  setOdds: (value: string) => void;
  gameType: string;
  setGameType: (value: string) => void;
  onCalculate: (e: React.FormEvent) => void;
}

const BettingForm: React.FC<Props> = ({
  stake,
  setStake,
  odds,
  setOdds,
  gameType,
  setGameType,
  onCalculate,
}) => {
  return (
    <form onSubmit={onCalculate} className="flex flex-col gap-5 mb-[30px]">
      <div className="flex flex-col gap-2">
        <label
          htmlFor="stake"
          className="font-semibold text-[#ffd700] text-[0.95rem] drop-shadow-[0_0_5px_rgba(255,215,0,0.3)]"
        >
          Stake Amount
        </label>
        <input
          type="number"
          id="stake"
          step="0.01"
          min="0.01"
          placeholder="Enter stake amount"
          required
          value={stake}
          onChange={(e) => setStake(e.target.value)}
          className="p-3 bg-[#0a0a0a] border-2 border-[#333] rounded-lg text-[1rem] text-[#e0e0e0] transition-all duration-300 focus:outline-none focus:border-[#ffd700] focus:shadow-[0_0_10px_rgba(255,215,0,0.3)] focus:bg-[#111] placeholder-[#666]"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="odds"
          className="font-semibold text-[#ffd700] text-[0.95rem] drop-shadow-[0_0_5px_rgba(255,215,0,0.3)]"
        >
          Odds
        </label>
        <input
          type="number"
          id="odds"
          step="0.01"
          min="1.01"
          placeholder="Enter odds"
          required
          value={odds}
          onChange={(e) => setOdds(e.target.value)}
          className="p-3 bg-[#0a0a0a] border-2 border-[#333] rounded-lg text-[1rem] text-[#e0e0e0] transition-all duration-300 focus:outline-none focus:border-[#ffd700] focus:shadow-[0_0_10px_rgba(255,215,0,0.3)] focus:bg-[#111] placeholder-[#666]"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="gameType"
          className="font-semibold text-[#ffd700] text-[0.95rem] drop-shadow-[0_0_5px_rgba(255,215,0,0.3)]"
        >
          Game Type
        </label>
        <select
          id="gameType"
          required
          value={gameType}
          onChange={(e) => setGameType(e.target.value)}
          className="p-3 bg-[#0a0a0a] border-2 border-[#333] rounded-lg text-[1rem] text-[#e0e0e0] transition-all duration-300 focus:outline-none focus:border-[#ffd700] focus:shadow-[0_0_10px_rgba(255,215,0,0.3)] focus:bg-[#111] cursor-pointer"
        >
          <option value="">Select game type</option>
          <option value="Slots">Slots</option>
          <option value="Poker">Poker</option>
          <option value="Football">Football</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <button
        type="submit"
        className="mt-2.5 p-[14px_28px] bg-linear-to-br from-[#ffd700] to-[#ffb700] text-[#0a0a0a] border-none rounded-lg text-[1.1rem] font-bold cursor-pointer transition-all duration-300 shadow-[0_4px_15px_rgba(255,215,0,0.4)] uppercase tracking-[1px] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(255,215,0,0.6)] active:translate-y-0 active:shadow-[0_2px_10px_rgba(255,215,0,0.4)]"
      >
        Calculate
      </button>
    </form>
  );
};

export default BettingForm;
