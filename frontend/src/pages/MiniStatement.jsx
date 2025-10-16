import React, { useEffect, useMemo, useState } from 'react'
import { useSession } from '../SessionContext.jsx'
import { apiGet } from '../api.js'
import { useNavigate } from 'react-router-dom'
import './mini-statement.css'

export default function MiniStatement() {
  const { t, API, token, navigate: sessionNavigate, balanceInfo } = useSession()
  const [rows, setRows] = useState([])
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [ok, setOk] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function load() {
    try {
      setLoading(true)
      const qs = new URLSearchParams()
      if (from) qs.set('from', from)
      if (to) qs.set('to', to)
      const data = await apiGet(API, `/mini?${qs.toString()}`, token, () => sessionNavigate('lang'))
      setRows(data)
    } catch (error) {
      console.error('Error loading mini statement:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load().catch(() => { }) }, [])

  const totals = useMemo(() => {
    let dep = 0, wd = 0
    rows.forEach(r => {
      // Add DEPOSIT and TRANSFER_IN to the credit/deposit total
      if (['DEPOSIT', 'TRANSFER_IN', 'TRANSFER'].includes(r.type)) {
        dep += Number(r.amount || 0)
      }

      // Add WITHDRAW, TRANSFER_OUT, and generic TRANSFER to the debit/withdrawal total
      if (['WITHDRAW', 'TRANSFER_OUT'].includes(r.type)) {
        wd += Number(r.amount || 0)
      }
    })
    return { dep, wd }
  }, [rows])

  async function downloadPdf() {
    const qs = new URLSearchParams()
    if (from) qs.set('from', from)
    if (to) qs.set('to', to)
    const url = `${API}/api/mini/atm/mini-statement/pdf?${qs.toString()}`
    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } })
    if (!res.ok) { setOk(''); return }
    const blob = await res.blob()
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'Mini_Statement.pdf'; document.body.appendChild(a); a.click(); document.body.removeChild(a)
    setOk('Receipt downloaded');
    setTimeout(() => navigate('/dashboard'), 800)
  }

  return (
    <div className="mini-statement-container">
      {/* Header */}
      <div className="statement-header">
        <h2 className="statement-title">{t?.miniStatement || 'Account Statement'}</h2>
        <div className="account-info">
          <div className="account-row">
            <span className="account-label">Account Type:</span>
            <span className="account-value">{balanceInfo?.account_type || 'Savings'}</span>
          </div>
          <div className="account-row">
            <span className="account-label">Current Balance:</span>
            <span className="account-value balance">₹{balanceInfo?.balance || '0.00'}</span>
          </div>
        </div>
      </div>

      {/* Success Message */}
      {ok && <div className="statement-success">{ok}</div>}

      {/* Date Filters */}
      <div className="date-filters">
        <input 
          type="date" 
          className="date-input" 
          value={from} 
          onChange={e => setFrom(e.target.value)} 
          placeholder="From Date"
        />
        <input 
          type="date" 
          className="date-input" 
          value={to} 
          onChange={e => setTo(e.target.value)} 
          placeholder="To Date"
        />
        <button className="filter-btn" onClick={load} disabled={loading}>
          {loading ? 'Loading...' : 'Apply Filter'}
        </button>
        <button className="download-btn" onClick={downloadPdf}>
          Download PDF
        </button>
      </div>

      {/* Statement Table */}
      <div className="statement-table-container">
        <table className="statement-table">
          <thead>
            <tr>
              <th>Date & Time</th>
              <th>Transaction Type</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Reference</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan="5" className="no-data">
                  {loading ? 'Loading transactions...' : 'No transactions found for the selected period.'}
                </td>
              </tr>
            ) : (
              rows.map(r => (
                <tr key={r.id}>
                  <td className="date-cell">{new Date(r.created_at).toLocaleString('en-IN')}</td>
                  <td className="type-cell">
                    <span className={`type-badge ${r.type?.toLowerCase()}`}>
                      {r.type}
                    </span>
                  </td>
                  <td className={`amount-cell ${['DEPOSIT', 'TRANSFER_IN'].includes(r.type) ? 'credit' : 'debit'}`}>
                    {['DEPOSIT', 'TRANSFER_IN'].includes(r.type) ? '+' : '-'}₹ {Number(r.amount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="status-cell">
                    <span className={`status-badge ${r.status?.toLowerCase()}`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="ref-cell">{r.id}</td>
                </tr>
              ))
            )}
          </tbody>
          {rows.length > 0 && (
            <tfoot>
              <tr className="totals-row">
                <td colSpan="2" className="totals-label">Transaction Summary</td>
                <td className="totals-amount">
                  <div className="total-item credit">
                    <span className="total-label">Credits:</span>
                    <span className="total-value">+₹ {totals.dep.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                  <div className="total-item debit">
                    <span className="total-label">Debits:</span>
                    <span className="total-value">-₹ {totals.wd.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                </td>
                <td colSpan="2"></td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {/* Action Buttons */}
      <div className="statement-actions">
        <button className="btn btn-back" onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </button>
      </div>
    </div>
  )
}


