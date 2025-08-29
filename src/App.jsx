import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setField, resetAll, compute } from './features/calculatorSlice.js'
import NumberInput from './components/NumberInput.jsx'
import ResultCard from './components/ResultCard.jsx'

export default function App() {
  const dispatch = useDispatch()
  const inputs = useSelector((s) => s.calc.inputs)
  const results = useSelector((s) => s.calc.results)

  const set = (key) => (val) => dispatch(setField({ key, value: val }))

  return (
    <div className="wrap">
      <header className="header">
        <h1>Kalkulator Kelayakan Pinjaman Rumah</h1>
        <p className="subtitle">DSR → harga rumah, pinjaman, ansuran & tempoh</p>
      </header>

      <main className="grid">
        <section className="card">
          <h2>Input</h2>

          <div className="grid-fields">
            <NumberInput
              id="grossIncome"
              label="1) Gaji kasar bulanan"
              suffix="RM"
              step="100"
              value={inputs.grossIncome}
              onChange={set('grossIncome')}
            />
            <NumberInput
              id="age"
              label="2) Umur (tahun ini)"
              step="1"
              value={inputs.age}
              onChange={set('age')}
            />
            <NumberInput
              id="commitments"
              label="3) Jumlah komitmen bulanan"
              suffix="RM"
              step="50"
              value={inputs.commitments}
              onChange={set('commitments')}
            />
            <NumberInput
              id="dsr"
              label="4) DSR % (disyorkan 60%)"
              suffix="%"
              step="1"
              value={inputs.dsr}
              onChange={set('dsr')}
            />
            <NumberInput
              id="rate"
              label="5) % kadar faedah pinjaman (p.a.)"
              suffix="%"
              step="0.01"
              value={inputs.interestRate}
              onChange={set('interestRate')}
            />
          </div>

          <div className="actions">
            <button className="btn primary" onClick={() => dispatch(compute())}>Kira semula</button>
            <button className="btn ghost" onClick={() => dispatch(resetAll())}>Set semula</button>
          </div>

          <p className="hint">
            Prinsip: (Komitmen sedia ada + Ansuran baru) ÷ Gaji ≤ DSR. Had umum tempoh: maksimum 35 tahun atau sehingga umur 70.
          </p>
        </section>

        <section>
          <ResultCard results={results} />
        </section>
      </main>

      <footer className="footer">
        <small>© {new Date().getFullYear()} Kalkulator Ringkas • React + Redux Toolkit • Vite
        <br />Coded by Zainuddin [at] Code Master https://www.codemaster.my
        </small>

      </footer>
    </div>
  )
}