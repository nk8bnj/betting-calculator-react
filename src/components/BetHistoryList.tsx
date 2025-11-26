import React from "react";
import type { BetHistoryItem } from "../types";

interface Props {
  history: BetHistoryItem[];
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

const BetHistoryList: React.FC<Props> = ({ history, onDelete, onClearAll }) => {
  const formatCurrency = (amount: number) => `$${amount.toFixed(2)}`;
  const formatDate = (timestamp: number) =>
    new Date(timestamp).toLocaleString();

  return (
    <div className="bg-linear-to-br from-[#1a1a1a] to-[#0f0f0f] rounded-xl p-[30px] shadow-[0_10px_40px_rgba(0,0,0,0.8)] border border-[rgba(255,215,0,0.2)]">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-[#ffd700] text-[1.5rem] drop-shadow-[0_0_8px_rgba(255,215,0,0.4)]">
          Bet History
        </h2>
        {history.length > 0 && (
          <button
            onClick={onClearAll}
            className="p-[8px_16px] bg-[#cc0000] text-white border-none rounded-md text-[0.9rem] font-semibold cursor-pointer transition-all duration-300 shadow-[0_2px_8px_rgba(204,0,0,0.4)] hover:bg-[#ff0000] hover:shadow-[0_4px_12px_rgba(255,0,0,0.6)] hover:-translate-y-px"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="flex flex-col gap-3">
        {history.length === 0 ? (
          <p className="text-center text-[#666] p-10 italic">
            No bets yet. Calculate your first bet to see history.
          </p>
        ) : (
          history
            .slice()
            .reverse()
            .map((entry) => {
              return (
                <div
                  key={entry.id}
                  className="bg-linear-to-br from-[#0a0a0a] to-[#111] border-2 border-[rgba(255,215,0,0.2)] rounded-lg p-[15px] flex justify-between items-center transition-all duration-300 shadow-[0_2px_8px_rgba(0,0,0,0.5)] hover:translate-x-[5px] hover:shadow-[0_4px_15px_rgba(255,215,0,0.3)] hover:border-[rgba(255,215,0,0.4)]"
                >
                  <div className="flex-1 grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-2.5 text-[0.9rem]">
                    <div className="flex flex-col">
                      <span className="font-semibold text-[#ffd700] text-[0.8rem] mb-1 drop-shadow-[0_0_5px_rgba(255,215,0,0.3)]">
                        Stake
                      </span>
                      <span className="text-[#e0e0e0]">
                        {formatCurrency(entry.stake)}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-[#ffd700] text-[0.8rem] mb-1 drop-shadow-[0_0_5px_rgba(255,215,0,0.3)]">
                        Odds
                      </span>
                      <span className="text-[#e0e0e0]">
                        {entry.odds.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-[#ffd700] text-[0.8rem] mb-1 drop-shadow-[0_0_5px_rgba(255,215,0,0.3)]">
                        Game Type
                      </span>
                      <span className="text-[#e0e0e0]">{entry.gameType}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-[#ffd700] text-[0.8rem] mb-1 drop-shadow-[0_0_5px_rgba(255,215,0,0.3)]">
                        Payout
                      </span>
                      <span className="text-[#e0e0e0]">
                        {formatCurrency(entry.payout)}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-[#ffd700] text-[0.8rem] mb-1 drop-shadow-[0_0_5px_rgba(255,215,0,0.3)]">
                        Profit
                      </span>
                      <span className="text-[#e0e0e0]">
                        {formatCurrency(entry.profit)}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-[#ffd700] text-[0.8rem] mb-1 drop-shadow-[0_0_5px_rgba(255,215,0,0.3)]">
                        Date
                      </span>
                      <span className="text-[#e0e0e0]">
                        {formatDate(entry.timestamp)}
                      </span>
                    </div>
                  </div>
                  <div className="ml-[15px]">
                    <button
                      onClick={() => onDelete(entry.id)}
                      className="p-[6px_12px] bg-[#cc0000] text-white border-none rounded-md text-[0.85rem] font-semibold cursor-pointer transition-all duration-300 shadow-[0_2px_6px_rgba(204,0,0,0.4)] hover:bg-[#ff0000] hover:shadow-[0_3px_10px_rgba(255,0,0,0.6)] hover:-translate-y-px"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })
        )}
      </div>
    </div>
  );
};

export default BetHistoryList;
