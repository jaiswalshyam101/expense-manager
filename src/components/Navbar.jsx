import React, { createContext, useContext } from 'react'
import TransactionContext from '../context/TransactionContext'

const Navbar = () => {

  const {showForm , dispatch} = useContext(TransactionContext)
    return (
    <nav className='bg-purple-800 py-2 px-8 shadow-xl flex item-center justify-between'>
      <h1 className='uppercase text-white font-bold '>Expense Manger</h1>
      {
        !showForm && <button onClick={() => dispatch({type : "HANDLE_FORM"})}  className='bg-blue-300 p-1 px-2 text-sm font-bold cursor-pointer hover:bg-blue-500'>Add Transaction</button>
      }
    </nav>
  )
}

export default Navbar