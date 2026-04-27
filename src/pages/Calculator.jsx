import React, { useState } from "react";

export default function Calculator() {
  const [mode, setMode] = useState("calc");
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  // ===== calculator =====
  const handleClick = (v) => setInput((p) => p + v);
  const clear = () => { setInput(""); setResult(""); };
  const backspace = () => setInput((p) => p.slice(0, -1));

  const calculate = () => {
    try {
      const res = eval(input);
      setResult(res);
    } catch {
      setResult("Error");
    }
  };

  // ===== expression =====
  const precedence = (op) => {
    if (op === "+" || op === "-") return 1;
    if (op === "*" || op === "/") return 2;
    return 0;
  };

  const infixToPostfix = (exp) => {
    let stack = [], out = [];
    for (let c of exp) {
      if (/\d/.test(c)) out.push(c);
      else if (c === "(") stack.push(c);
      else if (c === ")") {
        while (stack.length && stack.at(-1) !== "(") out.push(stack.pop());
        stack.pop();
      } else {
        while (stack.length && precedence(stack.at(-1)) >= precedence(c)) {
          out.push(stack.pop());
        }
        stack.push(c);
      }
    }
    while (stack.length) out.push(stack.pop());
    return out.join("");
  };

  const infixToPrefix = (exp) => {
    let rev = exp.split("").reverse().join("");
    rev = rev.replace(/\(/g, "t").replace(/\)/g, "(").replace(/t/g, ")");
    return infixToPostfix(rev).split("").reverse().join("");
  };

  const evalPostfix = (exp) => {
    let stack = [];
    for (let c of exp) {
      if (/\d/.test(c)) stack.push(Number(c));
      else {
        let b = stack.pop();
        let a = stack.pop();
        if (c === "+") stack.push(a + b);
        if (c === "-") stack.push(a - b);
        if (c === "*") stack.push(a * b);
        if (c === "/") stack.push(a / b);
      }
    }
    return stack[0];
  };

  return (
    <div style={{ maxWidth: 420, margin: "auto" }}>
      <h2>Calculator</h2>

      {/* 🔥 switch mode */}
      <div style={{ display: "flex", gap: 10, marginBottom: 15 }}>
        <button
          className={`btn ${mode==="calc" ? "nav-btn-active" : ""}`}
          onClick={() => setMode("calc")}
        >
          Calculator
        </button>
        <button
          className={`btn ${mode==="exp" ? "nav-btn-active" : ""}`}
          onClick={() => setMode("exp")}
        >
          Expression
        </button>
      </div>

      {/* input */}
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="input"
        placeholder="เช่น (3+5)*2"
      />

      <h3>Result: {result}</h3>

      {/* ===== MODE 1: CALCULATOR ===== */}
      {mode === "calc" && (
        <div className="calc-buttons">
          <button onClick={clear} className="btn btn-danger">C</button>
          <button onClick={backspace} className="btn btn-secondary">⌫</button>

          {["7","8","9","/","4","5","6","*","1","2","3","-","0",".","+"] .map((b)=>(
            <button key={b} onClick={()=>handleClick(b)} className="btn">{b}</button>
          ))}

          <button onClick={calculate} className="btn btn-primary-hero">=</button>
        </div>
      )}

      {/* ===== MODE 2: EXPRESSION ===== */}
      {mode === "exp" && (
        <div style={{ marginTop: 15, display:"flex", gap:10, flexWrap:"wrap" }}>
          <button
            className="btn"
            onClick={() => setResult(evalPostfix(infixToPostfix(input)))}
          >
            Infix → Result
          </button>

          <button
            className="btn"
            onClick={() => setResult(evalPostfix(input))}
          >
            Postfix → Result
          </button>

          <button
            className="btn"
            onClick={() =>
              setResult(
                `Postfix: ${infixToPostfix(input)} | Prefix: ${infixToPrefix(input)}`
              )
            }
          >
            Convert
          </button>
        </div>
      )}
    </div>
  );
}