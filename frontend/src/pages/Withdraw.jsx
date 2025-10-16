import React, { useEffect, useMemo, useState } from 'react'
import { useSession } from '../SessionContext.jsx'
import { apiPost } from '../api.js'
import DenominationSelector from '../components/DenominationSelector.jsx'
import TransactionPageLayout from '../components/TransactionPageLayout.jsx'
import { useNavigate } from 'react-router-dom'

export default function Withdraw(){
  const { t, API, token, balanceInfo, setBalanceInfo, setError, error, needReceipt } = useSession()
  const noteValues = useMemo(()=>[2000,1000,500,100],[])
  const [denoms, setDenoms] = useState({2000:0,1000:0,500:0,100:0})
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(()=>{ const total = noteValues.reduce((s,n)=>s+(denoms[n]||0)*n,0); setAmount(total?String(total):'') },[denoms, noteValues])

  async function submit(){
    if (loading) return
    setError('')
    const amt = Number(String(amount).replace(/[^\d]/g,''))
    if (!Number.isFinite(amt) || amt <= 0) { setError('Invalid amount'); return }
    try{
      setLoading(true)
      const r = await apiPost(API, '/tx/withdraw', { amount: amt }, token)
      if (typeof r?.balance === 'number') setBalanceInfo({ ...balanceInfo, balance: r.balance })
      const receiptPdf = needReceipt ? (r?.receiptUrl || '') : ''
      window.__txResult = { type:'withdraw', status:'success', amount: amt, balance: r?.balance ?? balanceInfo?.balance, reference: r?.referenceId ?? null, receiptPdf }
      navigate('/result')
    }catch(e){
      window.__txResult = { type:'withdraw', status:'failure', amount: amt, balance: balanceInfo?.balance, reference: null, receiptPdf: '' }
      navigate('/result')
    } finally { setLoading(false) }
  }

  return (
    <TransactionPageLayout
      title={t?.withdraw || 'Cash Withdrawal'}
      onSubmit={submit}
      onCancel={() => navigate('/dashboard')}
      onBack={() => navigate('/dashboard')}
      loading={loading}
      errorMessage={error}
      submitLabel={t?.submit || 'Withdraw'}
      accountInfo={{
        accountType: balanceInfo?.account_type,
        balance: balanceInfo?.balance
      }}
    >
      <input 
        className="transaction-input"
        placeholder={t?.amount || 'Enter amount'} 
        value={amount} 
        onChange={e => { 
          setError(''); 
          setAmount(e.target.value.replace(/[^\d]/g,'')) 
        }} 
        onKeyDown={e => { 
          if(e.key === 'Enter') submit() 
        }} 
      />
      
      <DenominationSelector 
        notes={noteValues} 
        values={denoms} 
        setValues={setDenoms} 
      />
    </TransactionPageLayout>
  )
}
