import React from 'react'
import { SessionProvider } from './SessionContext.jsx'
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import AtmFrame from './components/AtmFrame.jsx'
import Language from './pages/Language.jsx'
import Card from './pages/Card.jsx'
import Pin from './pages/Pin.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Withdraw from './pages/Withdraw.jsx'
import Deposit from './pages/Deposit.jsx'
import Transfer from './pages/Transfer.jsx'
import ChangePin from './pages/ChangePin.jsx'
import MiniStatement from './pages/MiniStatement.jsx'
import TransactionResult from './pages/TransactionResult.jsx'

export default function App(){
  return (
    <SessionProvider>
      <BrowserRouter>
        <AnimatedRoutes/>
      </BrowserRouter>
    </SessionProvider>
  )
}

function AnimatedRoutes(){
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Page title="Language Selection"><Language/></Page>} />
        <Route path="/card" element={<Page title="Card Entry"><Card/></Page>} />
        <Route path="/pin" element={<Page title="PIN Entry"><Pin/></Page>} />
        <Route path="/dashboard" element={<Page title="Main Menu"><Dashboard/></Page>} />
        <Route path="/withdraw" element={<Page title="Cash Withdrawal"><Withdraw/></Page>} />
        <Route path="/deposit" element={<Page title="Cash Deposit"><Deposit/></Page>} />
        <Route path="/transfer" element={<Page title="Fund Transfer"><Transfer/></Page>} />
        <Route path="/change-pin" element={<Page title="Change PIN"><ChangePin/></Page>} />
        <Route path="/mini-statement" element={<Page title="Account Statement"><MiniStatement/></Page>} />
        <Route path="/result" element={<Page title="Transaction Result"><TransactionResult/></Page>} />
        <Route path="*" element={<Navigate to="/" replace/>} />
      </Routes>
    </AnimatePresence>
  )
}

function Page({ children, title = "ATM Terminal" }){
  return (
    <AtmFrame title={title}>
      <motion.div 
        initial={{ opacity: 0, y: 12 }} 
        animate={{ opacity: 1, y: 0 }} 
        exit={{ opacity: 0, y: -12 }} 
        transition={{ duration: 0.3 }}
        style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        {children}
      </motion.div>
    </AtmFrame>
  )
}

