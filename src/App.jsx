import { useState } from "react";
import "./App.css";
import InputBox from "./components/InputBox";
import useCurrencyInfo from "./hooks/useCurrencyInfo";

function App() {
  const [amount, setAmount] = useState();
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo);

  const swap = () => {
    setFrom(to);
    setTo(from);
    setAmount(convertedAmount);
    setConvertedAmount(amount);
  };

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to]);
  };

  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-liner-to-br from-blue-950 via-purple-900 to-slate-900 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl p-6">
          <h1 className="text-3xl font-bold text-white text-center mb-6">
            Currency Converter
          </h1>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            {/* From Input */}
            <div className="mb-2">
              <InputBox
                label="From"
                amount={amount}
                currencyOptions={options}
                currency={from}
                onAmountChange={(value) => setAmount(value)}
                onCurrencyChange={(currency) => setFrom(currency)}
              />
            </div>

            {/* Swap Button */}
            <div className="relative h-8">
              <button
                type="button"
                onClick={swap}
                className="absolute left-1/2 -translate-x-1/2 -top-1
                bg-blue-600 hover:bg-blue-700 text-white
                border-4 border-slate-900 rounded-full
                w-12 h-12 flex items-center justify-center
                text-xl font-bold transition duration-300 hover:scale-110"
              >
                ⇅
              </button>
            </div>

            {/* To Input */}
            <div className="mt-2">
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOptions={options}
                currency={to}
                onCurrencyChange={(currency) => setTo(currency)}
                amountDisable
              />
            </div>

            {/* Convert Button */}
            <button
              type="submit"
              className="w-full mt-6 bg-blue-600 hover:bg-blue-700
              text-white font-semibold py-3 rounded-xl
              transition duration-300 hover:scale-[1.02] shadow-lg"
            >
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;