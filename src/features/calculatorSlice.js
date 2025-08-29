import { createSlice } from '@reduxjs/toolkit'

const clamp = (num, min, max) => Math.min(Math.max(num, min), max)

const initialState = {
  inputs: {
    grossIncome: 4000,   // gaji kasar bulanan (RM)
    age: 30,             // umur
    commitments: 0,      // komitmen bulanan (RM)
    dsr: 60,             // DSR %
    interestRate: 4.1    // % kadar faedah pinjaman p.a.
  },
  results: {
    housePrice100: 0,
    loanAmount90: 0,
    monthlyInstallment: 0,
    tenureYears: 0,
    message: ''
  }
}

// Formula helper: given monthly A, r (per month), n (months) => principal P
function principalFromPayment(A, r, n) {
  if (r <= 0) return A * n
  return A * (1 - Math.pow(1 + r, -n)) / r
}

const calculatorSlice = createSlice({
  name: 'calculator',
  initialState,
  reducers: {
    setField: (state, { payload }) => {
      const { key, value } = payload
      state.inputs[key] = value
    },
    resetAll: (state) => {
      state.inputs = { ...initialState.inputs }
      state.results = { ...initialState.results }
    },
    compute: (state) => {
      const { grossIncome, age, commitments, dsr, interestRate } = state.inputs

      // Guards & clamps
      const safeIncome = Math.max(0, Number(grossIncome) || 0)
      const safeCommit = Math.max(0, Number(commitments) || 0)
      const safeDSR = clamp(Number(dsr) || 0, 0, 100)
      const annualRate = Math.max(0, Number(interestRate) || 0) / 100

      // Max tenure: min(35 tahun, sehingga umur 70)
      const yearsLeftTo70 = Math.max(0, 70 - (Number(age) || 0))
      const tenureYears = clamp(Math.floor(Math.min(35, yearsLeftTo70)), 0, 35)

      // Available new installment by DSR rule:
      // (komitmen sedia ada + ansuran rumah) / gaji ≤ DSR
      // => ansuran maksimum = DSR * gaji - komitmen
      const maxDSRPayment = (safeDSR / 100) * safeIncome
      const availableMonthly = Math.max(0, maxDSRPayment - safeCommit)

      let message = ''
      if (tenureYears <= 0) {
        message = 'Tidak layak: tempoh pinjaman melebihi had umur. (Maks hingga umur 70 atau 35 tahun).'
      }
      if (availableMonthly <= 0) {
        message = (message ? message + ' ' : '') + 'Tidak ada baki DSR untuk ansuran baru.'
      }

      if (message) {
        state.results = {
          housePrice100: 0,
          loanAmount90: 0,
          monthlyInstallment: 0,
          tenureYears,
          message
        }
        return
      }

      const n = tenureYears * 12
      const r = annualRate / 12
      const loanPrincipal = principalFromPayment(availableMonthly, r, n) // 90% of house price
      const housePrice = loanPrincipal / 0.9

      state.results = {
        housePrice100: housePrice,
        loanAmount90: loanPrincipal,
        monthlyInstallment: availableMonthly,
        tenureYears,
        message: ''
      }
    }
  }
})

export const { setField, resetAll, compute } = calculatorSlice.actions
export default calculatorSlice.reducer