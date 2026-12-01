import React, { useContext } from 'react'
import TransactionContext from '../context/TransactionContext'

const Dashboard = () => {

  const {transactions} = useContext(TransactionContext)

  let income = transactions
  .filter(transaction => transaction.amount > 0)
  .reduce((acc , transaction) => acc + transaction.amount , 0 )

   let expense = transactions
  .filter(transaction => transaction.amount < 0)
  .reduce((acc , transaction) => acc + transaction.amount , 0 )

  let balance = transactions.reduce((acc , transaction) => acc + transaction.amount , 0)

  return (
    <div className='my-2 grid gap-4 grid-cols-1 md:grid-cols-3'>
        <div className='bg-green-500 p-4'>
          <h1 className='text-4xl font-bold text-white'>{income}</h1>
          <h2 className='text-white font-bold my-2 text-2xl'>Total Income </h2>
        </div>
        <div className='bg-red-500 p-4'>
          <h1 className='text-4xl font-bold text-white'>{expense}</h1>
          <h2 className='text-white font-bold my-2 text-2xl'>Total Expence </h2>
        </div>
        <div className='bg-blue-500 p-4'>
          <h1 className='text-4xl font-bold text-white'>{balance}</h1>
          <h2 className='text-white font-bold my-2 text-2xl'>Total Balance</h2>
        </div>
      </div>

  )
}

export default Dashboard