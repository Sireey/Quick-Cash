import React, { useEffect, useMemo, useState } from 'react'
import { useSession } from '../SessionContext.jsx'
import { apiPost } from '../api.js'
import DenominationSelector from '../components/DenominationSelector.jsx'
import TransactionPageLayout from '../components/TransactionPageLayout.jsx'
import { useNavigate } from 'react-router-dom'

export default function Deposit(){
  const { t, user, balanceInfo, setBalanceInfo, API, token, navigate: sessionNavigate, setError, error, needReceipt } = useSession()
  const noteValues = useMemo(()=>[2000,1000,500,100],[])
  const [denoms, setDenoms] = useState({2000:0,1000:0,500:0,100:0})
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(()=>{ const total = noteValues.reduce((s,n)=>s+(denoms[n]||0)*n,0); setAmount(total?String(total):'') },[denoms])

  async function submit(){
    if (loading) return
    setError('')
    const amt = Number(amount)
    if(!Number.isFinite(amt) || amt<=0){ setError('Invalid amount'); return }
    try{
      setLoading(true)
      const r = await apiPost(API, '/tx/deposit', { amount: amt }, token, ()=>sessionNavigate('lang'))
      setBalanceInfo({ ...balanceInfo, balance: r.balance })
      window.__txResult = { type:'deposit', status:'success', amount: amt, balance: r.balance, reference: null, receiptPdf: r.receiptPath || r.receiptURL || r.receiptUrl || r.receipt || '' }
      navigate('/result')
    }catch(e){
      window.__txResult = { type:'deposit', status:'failure', amount: amt, balance: balanceInfo?.balance, reference: null, receiptPdf: '' }
      navigate('/result')
    } finally {
      setLoading(false)
    }
  }

  return (
    <TransactionPageLayout
      title={t?.deposit || 'Cash Deposit'}
      onSubmit={submit}
      onCancel={() => navigate('/dashboard')}
      onBack={() => navigate('/dashboard')}
      loading={loading}
      errorMessage={error}
      submitLabel={t?.submit || 'Deposit'}
      accountInfo={{
        accountType: balanceInfo?.account_type,
        balance: balanceInfo?.balance
      }}
    >
      <input 
        className="transaction-input"
        placeholder={t?.amount || 'Enter amount'} 
        value={amount} 
        onChange={e => setAmount(e.target.value.replace(/[^\d]/g,''))} 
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
