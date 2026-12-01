import React, { useContext } from 'react'
import TransactionContext from '../context/TransactionContext'

const ListItem = ({transaction}) => {

  const{dispatch} = useContext(TransactionContext)
  return (
     <li className='my-2 relative p-4 border border-gray-200 shadow-xl  '>
          <p className='text-sm text-gray-400 my-2'>#{transaction.id}</p>
          <h1 className='font-bold text-4xl'>{transaction.amount}</h1>
          <h2 className='text-xl font-semibold'>{transaction.text}</h2>
          <div className='absolute right-5 top-5'>
            <button onClick={() => dispatch({type :"EDIT" , payload : transaction})}  className='bg-yellow-500 hover:bg-yellow-600 cursor-pointer mx-1 p-1 px-2 text-sm font-bold text-white'>Edit</button>
            <button onClick={() => dispatch({type :"REMOVE" , payload : transaction.id})}  className='bg-red-500 hover:bg-red-600 cursor-pointer mx-1 p-1 px-2 text-sm font-bold text-white'>Delete</button>
          </div>
        </li>
  )
}

export default ListItem