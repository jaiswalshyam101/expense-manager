import React, { useContext,  } from 'react'
import Navbar from './components/Navbar'
import Form from './components/Form'
import Dashboard from './components/Dashboard'
import Listgroup from './components/Listgroup'
import TransactionContext from './context/TransactionContext'

const App = () => {

  const {showForm} = useContext(TransactionContext)
  
  return (

    <>
    <Navbar />
    <div className='p-8'>
      {
        showForm && <Form/>
      }
      <Dashboard/>
      <Listgroup/>
    </div>
    </>
  )
}

export default App