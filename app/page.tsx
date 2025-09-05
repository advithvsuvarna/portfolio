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
      <div className="calculator p-4 rounded-xl shadow-lg border border-foreground/[.15] dark:border-white/[.15] dark">
        <div className="calculator-display">
          {displayValue}
        </div>
        <div className="calculator-grid">
          <button
            onClick={handleClearClick}
            className="calculator-button clear-button col-span-3"
          >
            AC
          </button>
          <button
            onClick={() => handleOperatorClick("/")}
            className="calculator-button operator-button"
          >
            &divide;
          </button>
          <button
            onClick={() => handleDigitClick("7")}
            className="calculator-button digit-button"
          >
            7
          </button>
          <button
            onClick={() => handleDigitClick("8")}
            className="calculator-button digit-button"
          >
            8
          </button>
          <button
            onClick={() => handleDigitClick("9")}
            className="calculator-button digit-button"
          >
            9
          </button>
          <button
            onClick={() => handleOperatorClick("*")}
            className="calculator-button operator-button"
          >
            &times;
          </button>
          <button
            onClick={() => handleDigitClick("4")}
            className="calculator-button digit-button"
          >
            4
          </button>
          <button
            onClick={() => handleDigitClick("5")}
            className="calculator-button digit-button"
          >
            5
          </button>
          <button
            onClick={() => handleDigitClick("6")}
            className="calculator-button digit-button"
          >
            6
          </button>
          <button
            onClick={() => handleOperatorClick("-")}
            className="calculator-button operator-button"
          >
            -
          </button>
          <button
            onClick={() => handleDigitClick("1")}
            className="calculator-button digit-button"
          >
            1
          </button>
          <button
            onClick={() => handleDigitClick("2")}
            className="calculator-button digit-button"
          >
            2
          </button>
          <button
            onClick={() => handleDigitClick("3")}
            className="calculator-button digit-button"
          >
            3
          </button>
          <button
            onClick={() => handleOperatorClick("+")}
            className="calculator-button operator-button"
          >
            +
          </button>
          <button
            onClick={() => handleDigitClick("0")}
            className="calculator-button digit-button col-span-2"
          >
            0
          </button>
          <button
            onClick={handleDecimalClick}
            className="calculator-button digit-button"
          >
            .
          </button>
          <button
            onClick={handleEqualsClick}
            className="calculator-button equals-button"
          >
            =
          </button>
        </div>
      </div>
    </div>
  );
}