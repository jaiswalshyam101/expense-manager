import React, { use, useContext } from 'react'
import ListItem from './ListItem'
import TransactionContext from '../context/TransactionContext'

const Listgroup = () => {
  const {transactions} = useContext(TransactionContext)
  return (
    <ul className='my-4'>
       {
        transactions.map(transaction => <ListItem key={transaction.id} transaction={transaction}/>  )
       }
      </ul>
  )
}

export default Listgroup