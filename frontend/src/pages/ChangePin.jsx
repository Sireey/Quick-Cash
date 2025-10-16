import React, { useState } from 'react'
import { useSession } from '../SessionContext.jsx'
import { apiPost } from '../api.js'
import { useNavigate } from 'react-router-dom'
import TransactionPageLayout from '../components/TransactionPageLayout.jsx'
import './change-pin.css'

export default function ChangePin() {
  const {
    t, API, token,
    navigate: sessionNavigate,   // <-- rename the session router helper
    setError, error, success, setSuccess,
    balanceInfo
  } = useSession()

  const navigate = useNavigate() // <-- use React Router for real page navigation

  const [oldPin, setOldPin] = useState('')
  const [otp, setOtp] = useState('')
  const [newPin, setNewPin] = useState('')
  const [confirmNewPin, setConfirmNewPin] = useState('')
  const [loading, setLoading] = useState(false)

  async function requestOtp() {
    setError(''); setSuccess('')
    setLoading(true)
    try {
      const res = await apiPost(API, '/pin/request-otp', {}, token, () => sessionNavigate('/lang'))
      // Show the OTP in simulator to avoid SMS dependency
      if(res?.code){ setSuccess(`OTP: ${res.code}`) } else { setSuccess('OTP sent') }
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  async function submit() {
    setError(''); setSuccess('')
    if (!/^\d{4}(\d{2})?$/.test(newPin || '')) { setError(t.pinErrorInvalid); return }
    if (newPin !== confirmNewPin) { setError('PINs do not match'); return }
    if (!oldPin || !otp || !newPin || !confirmNewPin) { setError('All fields are required'); return }
    
    setLoading(true)
    try {
      await apiPost(
        API,
        '/pin/change',
        { oldPin, newPin, confirmNewPin, otp },
        token,
        () => sessionNavigate('/lang') // <-- absolute path here too
      )
      setSuccess('PIN updated successfully')
      setTimeout(() => navigate('/dashboard'), 800) // <-- real navigation
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  function goDashboard() {
    // Use React Router navigate for the Back button
    navigate('/dashboard')
  }

  const accountInfo = {
    balance: balanceInfo?.balance || 0,
    accountType: 'Savings Account'
  }

  return (
    <TransactionPageLayout
      title={t?.changePin || 'Change PIN'}
      onSubmit={submit}
      onCancel={goDashboard}
      onBack={goDashboard}
      loading={loading}
      errorMessage={error}
      submitLabel={t?.submit || 'Update PIN'}
      accountInfo={accountInfo}
    >
      <div className="change-pin-container">
        {/* Current PIN Section */}
        <div className="pin-section">
          <h3 className="section-title">Current PIN</h3>
          <div className="input-group">
            <input
              type="password"
              placeholder={t?.changePinOld || 'Enter current PIN'}
              value={oldPin}
              onChange={e => setOldPin(e.target.value.replace(/\D/g, ''))}
              maxLength={6}
              className="pin-input"
            />
          </div>
        </div>

        {/* OTP Section */}
        <div className="otp-section">
          <h3 className="section-title">Verification</h3>
          <div className="otp-group">
            <button 
              className="otp-btn"
              onClick={requestOtp}
              disabled={loading}
            >
              {loading ? 'Sending...' : (t?.changePinOtp || 'Request OTP')}
            </button>
            <input
              type="text"
              placeholder={t?.changePinOtp || 'Enter OTP'}
              value={otp}
              onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
              maxLength={6}
              className="otp-input"
            />
          </div>
          {success && <div className="success-message">{success}</div>}
        </div>

        {/* New PIN Section */}
        <div className="pin-section">
          <h3 className="section-title">New PIN</h3>
          <div className="input-group">
            <input
              type="password"
              placeholder={t?.changePinNew || 'Enter new PIN'}
              value={newPin}
              onChange={e => setNewPin(e.target.value.replace(/\D/g, ''))}
              maxLength={6}
              className="pin-input"
            />
          </div>
          <div className="input-group">
            <input
              type="password"
              placeholder={t?.changePinConfirm || 'Confirm new PIN'}
              value={confirmNewPin}
              onChange={e => setConfirmNewPin(e.target.value.replace(/\D/g, ''))}
              maxLength={6}
              className="pin-input"
            />
          </div>
        </div>

        {/* PIN Requirements */}
        <div className="pin-requirements">
          <h4>PIN Requirements:</h4>
          <ul>
            <li>Must be 4 or 6 digits</li>
            <li>Numbers only</li>
            <li>Keep your PIN secure and private</li>
          </ul>
        </div>
      </div>
    </TransactionPageLayout>
  )
}
