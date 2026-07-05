
import { useState } from 'react'

function RandomNumber() {

  
  const [number, setNumber] = useState(null)

  
  function handleGenerate() {
  
    var random = Math.floor(Math.random() * 100) + 1
    setNumber(random)
  }

  return (
    <div className="wrapper">

      <h1 className="title">Random Number Generator</h1>
      <p className="subtitle">Range: 1 — 100</p>


      <div className="number-box">

       
        {number === null ? (
          <p className="placeholder">No number generated yet</p>
        ) : (
          <p className="number">{number}</p>
        )}

      </div>

      {/* BUTTON */}
      <button className="btn" onClick={handleGenerate}>
        Generate Random Number
      </button>

     
      {number !== null && (
        <p className="hint">Click again to generate a new number</p>
      )}

    </div>
  )
}

export default RandomNumber