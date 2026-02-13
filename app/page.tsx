"use client";
import { useState } from "react";

/* ======================
   Parent Component
====================== */
const Home = () => {
  const [bill, setBill] = useState<number>(0);
  const [selectedTip, setSelectedTip] = useState<number | null>(null);
  const [tipAmount, setTipAmount] = useState<number>(0);
  const [total, setTotal] = useState<number>(0);

  const calculate = () => {
    if (selectedTip === null) {
      setTipAmount(0);
      setTotal(bill);
      return;
    }
    const tip = bill * (selectedTip / 100);
    setTipAmount(tip);
    setTotal(bill + tip);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="w-[1100px] bg-white shadow-xl rounded-xl p-10">
        <h1 className="text-center text-4xl font-bold text-blue-600 mb-10">
          Tip Calculator
        </h1>

        <div className="grid grid-cols-2 gap-10">
          <LeftPanel
            bill={bill}
            setBill={setBill}
            selectedTip={selectedTip}
            setSelectedTip={setSelectedTip}
            onCalculate={calculate}
          />

          <RightPanel tipAmount={tipAmount} total={total} />
        </div>
      </div>
    </div>
  );
};

/* ======================
   Child : LeftPanel
====================== */
interface LeftPanelProps {
  bill: number;
  setBill: (value: number) => void;
  selectedTip: number | null;
  setSelectedTip: (value: number | null) => void;
  onCalculate: () => void;
}

const LeftPanel = ({
  bill,
  setBill,
  selectedTip,
  setSelectedTip,
  onCalculate,
}: LeftPanelProps) => {
  return (
    <div className="space-y-8">
      <div>
        <label className="block text-2xl font-bold mb-2">Bill</label>
        <input
          type="number"
          className="w-full bg-yellow-300 text-center text-2xl p-4 rounded"
          value={bill}
          onChange={(e) => setBill(Number(e.target.value))}
        />
      </div>

      <div>
        <label className="block text-2xl font-bold mb-4">Tip</label>
        <button
          className={`w-[120px] p-4 text-xl rounded
            ${
              selectedTip === 5
                ? "bg-blue-500 text-white"
                : "bg-sky-200"
            }`}
          onClick={() =>
            setSelectedTip(selectedTip === 5 ? null : 5)
          }
        >
          5%
        </button>
        <button
          className={` m-5 w-[120px] p-4 text-xl rounded
            ${
              selectedTip === 10
                ? "bg-blue-500 text-white"
                : "bg-sky-200"
            }`}
          onClick={() =>
            setSelectedTip(selectedTip === 10 ? null : 10)
          }
        >
          10%
        </button>
      </div>

      <button
        className="w-full bg-teal-300 hover:bg-teal-400 text-2xl py-4 rounded font-semibold"
        onClick={onCalculate}
      >
        Calculate
      </button>
    </div>
  );
};

/* ======================
   Child : RightPanel
====================== */
interface RightPanelProps {
  tipAmount: number;
  total: number;
}

const RightPanel = ({ tipAmount, total }: RightPanelProps) => {
  return (
    <div className="space-y-10">
      <div>
        <p className="text-3xl font-bold mb-3">Tip Total</p>
        <div className="bg-pink-200 text-center text-3xl p-6 rounded">
          {tipAmount.toFixed(2)}
        </div>
      </div>

      <div>
        <p className="text-3xl font-bold mb-3">Bill Total</p>
        <div className="bg-pink-200 text-center text-4xl font-bold p-6 rounded">
          {total.toFixed(2)}
        </div>
      </div>
    </div>
  );
};

export default Home;
