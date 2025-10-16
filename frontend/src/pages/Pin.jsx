// src/pages/Pin.jsx
import React, { useEffect, useState } from 'react'
import { useSession } from '../SessionContext.jsx'
import { apiGet, apiPost } from '../api.js'
import { useNavigate } from 'react-router-dom'
import AtmPinScreen from '../components/AtmPinScreen.jsx'

export default function Pin(){
  const {
    API, t,
    cardNumber,
    setToken, setError, error,
    setBalanceInfo, clearMessages,
  } = useSession()

  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const cleanCard = (cardNumber || '').replace(/\D/g, '')
    if (cleanCard.length !== 16) {
      setError?.(t?.cardRequired || 'Please enter your card number first.')
      navigate('/card')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function handlePinSubmit(pin){
    clearMessages()
    try{
      const cleanPin  = pin.replace(/\D/g,'')
      const cleanCard = (cardNumber || '').replace(/\D/g,'')

      if (cleanPin.length !== 4 && cleanPin.length !== 6) {
        throw new Error(t?.pinErrorInvalid || 'Invalid PIN. Enter 4 or 6 digits.')
      }
      if (cleanCard.length !== 16) {
        throw new Error(t?.cardErrorInvalid || 'Invalid card number. Please re-enter.')
      }

      setLoading(true)
      const r = await apiPost(API, '/auth/pin/verify', { cardNumber: cleanCard, pin: cleanPin })
      setToken(r.token)
      const b = await apiGet(API, '/tx/balance', r.token)
      setBalanceInfo(b)
      navigate('/dashboard')
    }catch(e){
      const msg = (e?.message || '').toLowerCase()
      if (msg.includes('card')) {
        setError(t?.pinVerifyFailed || 'PIN verification failed. Please try again.')
      } else {
        setError(e.message)
      }
      throw e; // Re-throw so AtmPinScreen can handle the error state
    } finally {
      setLoading(false)
    }
  }

  function handleCancel(){
    navigate(-1)
  }

  // Extract last 4 digits of card number
  const cardLast4 = (cardNumber || '').replace(/\D/g, '').slice(-4) || '1234'

  return (
    <AtmPinScreen
      onSubmit={handlePinSubmit}
      onCancel={handleCancel}
      loading={loading}
      errorMessage={error || ''}
      cardLast4={cardLast4}
      quickCashAmounts={[]} // Remove quick cash for cleaner ATM look
      enableSound={false}
      maxPinLength={4}
      t={t}
    />
  )
}
