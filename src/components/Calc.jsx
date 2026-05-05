import React, { useState } from 'react'
import './Calc.css'

const Calc = () => {
    const [data, setData] = useState("");

    const getValue = (e) => {
        console.log(e.target.value)
        setData(data.concat(e.target.value));
    }

    const calculation = () => {
        try {
            setData(eval(data).toString());
        } catch (err) {
            setData("Error")
        }
    }

    const clear = () => {
        setData("");
    }

    const back = () => {
        setData(data.slice(0, -1));
    }

  return (
    <>
      <div className='container'>
        <div>
          <input placeholder="0" value={data} readOnly/>
        </div>
        <br />

        <button onClick={getValue} value="(">(</button>
        <button onClick={getValue} value=")">)</button>
        <button onClick={getValue} value="%">%</button>
        <button onClick={clear} value="AC">AC</button>

        <button onClick={getValue} value="7">7</button>
        <button onClick={getValue} value="8">8</button>
        <button onClick={getValue} value="9">9</button>
        <button onClick={getValue} value="*">*</button>

        <button onClick={getValue} value="4">4</button>
        <button onClick={getValue} value="5">5</button>
        <button onClick={getValue} value="6">6</button>
        <button onClick={getValue} value="-">-</button>

        <button onClick={getValue} value="1">1</button>
        <button onClick={getValue} value="2">2</button>
        <button onClick={getValue} value="3">3</button>
        <button onClick={getValue} value="+">+</button>

        <button onClick={getValue} value="0">0</button>
        <button onClick={back} value="Back">Back</button>
        <button onClick={calculation} value="=">=</button>
        <button onClick={getValue} value="/">/</button>
      </div>
    </>
  );
}

export default Calc
