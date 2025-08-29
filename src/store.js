import { configureStore } from '@reduxjs/toolkit'
import calculatorReducer from './features/calculatorSlice.js'

const store = configureStore({
  reducer: {
    calc: calculatorReducer
  }
})

export default store