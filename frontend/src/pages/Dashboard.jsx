import React, { useEffect, useState } from 'react'
import { useSession } from '../SessionContext.jsx'
import { apiGet } from '../api.js'
import { useNavigate } from 'react-router-dom'
import './dashboard.css'

function maskCard(card){ return /^\d{16}$/.test(card||'') ? '************'+card.slice(-4) : '' }

const cards = [
  { 
    key:'withdraw', 
    label:'Cash Withdrawal', 
    to:'/withdraw', 
    icon:'💰',
    color: '#4A90A4',
    desc: 'Withdraw cash from your account'
  },
  { 
    key:'deposit', 
    label:'Cash Deposit', 
    to:'/deposit', 
    icon:'💵',
    color: '#6BB6C7',
    desc: 'Deposit cash into your account'
  },
  { 
    key:'transfer', 
    label:'Fund Transfer', 
    to:'/transfer', 
    icon:'🔁',
    color: '#7A9BB3',
    desc: 'Transfer funds to another account'
  },
  { 
    key:'mini', 
    label:'Account Statement', 
    to:'/mini-statement', 
    icon:'📄',
    color: '#E0D5C7',
    desc: 'View recent transactions'
  },
  { 
    key:'pin', 
    label:'Change PIN', 
    to:'/change-pin', 
    icon:'🔐',
    color: '#3A668C',
    desc: 'Update your security PIN'
  },
]

export default function Dashboard(){
  const { t, user, balanceInfo, setBalanceInfo, API, token, navigate: sessionNavigate, cardNumber, countdown, logout } = useSession()
  const navigate = useNavigate()
  const [currentDateTime, setCurrentDateTime] = useState(new Date())

  useEffect(()=>{
    if(!token) return
    apiGet(API, '/tx/balance', token, ()=>sessionNavigate('lang')).then(setBalanceInfo).catch(()=>{})
  },[token])


  // Update date/time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const formatDateTime = (date) => {
    return date.toLocaleString('en-IN', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    })
  }

  const formatCountdown = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="dashboard-container">
      {/* Header with Session Info */}
      <div className="dashboard-header">
        <div className="header-left">
          <h2 className="dashboard-title">{t?.dashboard || 'Main Menu'}</h2>
          <div className="welcome-message">{t?.welcome || 'Welcome'}, {user?.name || 'User'}</div>
        </div>
        <div className="header-right">
          <div className="session-info">
            <div className="datetime-display">{formatDateTime(currentDateTime)}</div>
            <div className="session-timer">
              <span className="timer-label">Session:</span>
              <span className={`timer-countdown ${countdown <= 10 ? 'timer-warning' : ''}`}>
                {formatCountdown(countdown)}
              </span>
            </div>
            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Account Info Card */}
      <div className="account-info-card">
        <div className="account-details">
          <div className="account-item">
            <span className="account-label">{t?.accountType || 'Account Type'}:</span>
            <span className="account-value">{balanceInfo?.account_type || 'Savings'}</span>
          </div>
          <div className="account-item">
            <span className="account-label">{t?.balance || 'Balance'}:</span>
            <span className="account-value balance-amount">₹{balanceInfo?.balance || '0.00'}</span>
          </div>
          <div className="account-item">
            <span className="account-label">{t?.maskedCard || 'Card'}:</span>
            <span className="account-value card-number">{maskCard(cardNumber)}</span>
          </div>
        </div>
      </div>

      {/* Service Cards */}
      <div className="service-cards-grid">
        {cards.map(c => (
          <button 
            key={c.key} 
            className="service-card"
            style={{'--card-color': c.color}}
            onClick={()=>navigate(c.to)}
          >
            <div className="service-card-icon">{c.icon}</div>
            <div className="service-card-content">
              <h3 className="service-card-title">{c.label}</h3>
              <p className="service-card-desc">{c.desc}</p>
            </div>
            <div className="service-card-arrow">→</div>
          </button>
        ))}
      </div>

    </div>
  )
}


