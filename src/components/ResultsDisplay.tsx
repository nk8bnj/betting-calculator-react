import React from "react";

interface Props {
  payout: number;
  profit: number;
}

const ResultsDisplay: React.FC<Props> = ({ payout, profit }) => {
  const formatCurrency = (amount: number) => `$${amount.toFixed(2)}`;

  return (
    <div className="bg-linear-to-br from-[#0a0a0a] to-[#111] rounded-lg p-5 border-2 border-[rgba(255,215,0,0.3)] shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]">
      <h2 className="mb-[15px] text-[#ffd700] text-[1.3rem] drop-shadow-[0_0_8px_rgba(255,215,0,0.4)]">
        Results
      </h2>
      <div className="flex justify-between items-center py-2.5 border-b border-[rgba(255,215,0,0.2)]">
        <span className="font-semibold text-[#bbb]">Potential Payout:</span>
        <span className="text-[1.3rem] font-bold text-[#ffd700] drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]">
          {formatCurrency(payout)}
        </span>
      </div>
      <div className="flex justify-between items-center py-2.5">
        <span className="font-semibold text-[#bbb]">Potential Profit:</span>
        <span className="text-[1.3rem] font-bold text-[#ffd700] drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]">
          {formatCurrency(profit)}
        </span>
      </div>
    </div>
  );
};

export default ResultsDisplay;
