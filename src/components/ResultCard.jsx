import React from 'react'

const fmtMYR = (n) =>
  'RM ' + (Number(n || 0)).toLocaleString('ms-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export default function ResultCard({ results }) {
  const { housePrice100, loanAmount90, monthlyInstallment, tenureYears, message } = results

  return (
    <div className="card">
      <h2>Anggaran kelayakan anda</h2>

      {message ? (
        <div className="alert">{message}</div>
      ) : (
        <div className="results">
          <div className="result-row">
            <span>Harga rumah penuh (100%)</span>
            <strong>{fmtMYR(housePrice100)}</strong>
          </div>
          <div className="result-row">
            <span>Jumlah pinjaman (90%)</span>
            <strong>{fmtMYR(loanAmount90)}</strong>
          </div>
          <div className="result-row">
            <span>Ansuran bulanan rumah</span>
            <strong>{fmtMYR(monthlyInstallment)}</strong>
          </div>
          <div className="result-row">
            <span>Tempoh pinjaman</span>
            <strong>{tenureYears} tahun</strong>
          </div>
        </div>
      )}

      <p className="note">
        Nota: Ini hanyalah anggaran berdasarkan DSR dan kadar faedah yang diisi. Terma bank sebenar mungkin berbeza.
      </p>
    </div>
  )
}