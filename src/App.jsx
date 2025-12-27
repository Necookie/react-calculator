import { useState } from 'react'
import './App.css'
import logo from './assets/logo.png.png'

const App = () => {

  const [calc, setCalc] = useState({num: "", res: ""});
  
  const handleClick = (value) => {
    if (value === "C") {
      setCalc({num: "", res: ""});
    } else if (value === "←") {
      setCalc({
        ...calc,
        num: calc.num.slice(0, -1)
      });
    } else if (value === "=") {
      try {
        const result = eval(calc.num.replace(/X/g, "*"));

        setCalc({num: "", res: result.toString()});
      } catch {
        setCalc({num: "Error", res: ""});
      } 
    } else {
      // Prevent error
      const ops = ["/", "*", "-", "+", ".", "%"];
      if (ops.includes(value) && ops.includes(calc.num.slice(-1))) {
        return;
      }

      setCalc({ ...calc, num: calc.num + value});
    }
  }
  const btnValues = [
    ["C", "←", "%", "/"],
    ["7", "8", "9", "X"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", ".", "="],
  ];

  return (
    <div className="container">
      <div className="page-header">
          <img src={logo} alg="logo"  className="logo-img"></img>
          <span className="brand-name">necookie_dev</span>
        </div>
      <div className="wrapper">
        {/* the screen*/} 
        <div className="screen">
          {calc.num ? calc.num : calc.res}
        </div>

        {/* the buttons*/}
        <div className="buttonBox">
          {btnValues.flat().map((btn, i) => {
            return (
              <button key={i} className={btn === "=" ? "equals" : ""} onClick={() => handleClick(btn)}>
                {btn}
              </button>
            )
          })}

        </div>

      </div>
    </div>
  )
}


export default App
