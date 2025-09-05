"use client";
import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [displayValue, setDisplayValue] = useState("0");
  const [firstOperand, setFirstOperand] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);

  const handleDigitClick = (digit: string) => {
    if (waitingForSecondOperand) {
      setDisplayValue(digit);
      setWaitingForSecondOperand(false);
    } else {
      setDisplayValue(displayValue === "0" ? digit : displayValue + digit);
    }
  };

  const handleDecimalClick = () => {
    if (!displayValue.includes(".")) {
      setDisplayValue(displayValue + ".");
    }
  };

  const handleOperatorClick = (nextOperator: string) => {
    const inputValue = parseFloat(displayValue);
    if (firstOperand === null) {
      setFirstOperand(inputValue);
    } else if (operator) {
      const result = performCalculation(operator, firstOperand, inputValue);
      setDisplayValue(String(result));
      setFirstOperand(result);
    }
    setWaitingForSecondOperand(true);
    setOperator(nextOperator);
  };

  const performCalculation = (op: string, a: number, b: number) => {
    switch (op) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "*":
        return a * b;
      case "/":
        return a / b;
      default:
        return b;
    }
  };

  const handleEqualsClick = () => {
    const inputValue = parseFloat(displayValue);
    if (operator) {
      const result = performCalculation(operator, firstOperand!, inputValue);
      setDisplayValue(String(result));
      setFirstOperand(null);
      setOperator(null);
      setWaitingForSecondOperand(true);
    }
  };

  const handleClearClick = () => {
    setDisplayValue("0");
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };

  return (
    <div className="flex justify-center items-center min-h-screen font-sans bg-background">
      <div className="calculator p-4 rounded-xl shadow-lg border border-foreground/[.15] dark:border-white/[.15]">
        <div className="calculator-display bg-foreground text-background text-right p-4 rounded-lg text-4xl mb-4 overflow-hidden">
          {displayValue}
        </div>
        <div className="calculator-grid grid grid-cols-4 gap-2">
          <button
            onClick={handleClearClick}
            className="col-span-3 bg-gray-300 text-black rounded-lg p-4 text-2xl font-bold dark:bg-gray-700 dark:text-white"
          >
            AC
          </button>
          <button
            onClick={() => handleOperatorClick("/")}
            className="bg-orange-500 text-white rounded-lg p-4 text-2xl font-bold dark:bg-orange-600"
          >
            &divide;
          </button>
          <button
            onClick={() => handleDigitClick("7")}
            className="bg-gray-200 text-black rounded-lg p-4 text-2xl font-bold dark:bg-gray-800 dark:text-white"
          >
            7
          </button>
          <button
            onClick={() => handleDigitClick("8")}
            className="bg-gray-200 text-black rounded-lg p-4 text-2xl font-bold dark:bg-gray-800 dark:text-white"
          >
            8
          </button>
          <button
            onClick={() => handleDigitClick("9")}
            className="bg-gray-200 text-black rounded-lg p-4 text-2xl font-bold dark:bg-gray-800 dark:text-white"
          >
            9
          </button>
          <button
            onClick={() => handleOperatorClick("*")}
            className="bg-orange-500 text-white rounded-lg p-4 text-2xl font-bold dark:bg-orange-600"
          >
            &times;
          </button>
          <button
            onClick={() => handleDigitClick("4")}
            className="bg-gray-200 text-black rounded-lg p-4 text-2xl font-bold dark:bg-gray-800 dark:text-white"
          >
            4
          </button>
          <button
            onClick={() => handleDigitClick("5")}
            className="bg-gray-200 text-black rounded-lg p-4 text-2xl font-bold dark:bg-gray-800 dark:text-white"
          >
            5
          </button>
          <button
            onClick={() => handleDigitClick("6")}
            className="bg-gray-200 text-black rounded-lg p-4 text-2xl font-bold dark:bg-gray-800 dark:text-white"
          >
            6
          </button>
          <button
            onClick={() => handleOperatorClick("-")}
            className="bg-orange-500 text-white rounded-lg p-4 text-2xl font-bold dark:bg-orange-600"
          >
            -
          </button>
          <button
            onClick={() => handleDigitClick("1")}
            className="bg-gray-200 text-black rounded-lg p-4 text-2xl font-bold dark:bg-gray-800 dark:text-white"
          >
            1
          </button>
          <button
            onClick={() => handleDigitClick("2")}
            className="bg-gray-200 text-black rounded-lg p-4 text-2xl font-bold dark:bg-gray-800 dark:text-white"
          >
            2
          </button>
          <button
            onClick={() => handleDigitClick("3")}
            className="bg-gray-200 text-black rounded-lg p-4 text-2xl font-bold dark:bg-gray-800 dark:text-white"
          >
            3
          </button>
          <button
            onClick={() => handleOperatorClick("+")}
            className="bg-orange-500 text-white rounded-lg p-4 text-2xl font-bold dark:bg-orange-600"
          >
            +
          </button>
          <button
            onClick={() => handleDigitClick("0")}
            className="col-span-2 bg-gray-200 text-black rounded-lg p-4 text-2xl font-bold dark:bg-gray-800 dark:text-white"
          >
            0
          </button>
          <button
            onClick={handleDecimalClick}
            className="bg-gray-200 text-black rounded-lg p-4 text-2xl font-bold dark:bg-gray-800 dark:text-white"
          >
            .
          </button>
          <button
            onClick={handleEqualsClick}
            className="bg-orange-500 text-white rounded-lg p-4 text-2xl font-bold dark:bg-orange-600"
          >
            =
          </button>
        </div>
      </div>
    </div>
  );
}