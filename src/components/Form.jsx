import React, { useContext, useEffect, useState } from 'react'
import TransactionContext from '../context/TransactionContext'

const Form = () => {
  const [text, setText] = useState("")
  const [amount, setAmount] = useState("")

  const { edit, dispatch } = useContext(TransactionContext)

  const handleSubmit = (e) => {
    e.preventDefault()

    !edit.isEdit ?
      dispatch({ type: "ADD", payload: { id: crypto.randomUUID(), text: text, amount: Number(amount) } }) :
      dispatch({ type: "UPDATE", payload: { id: edit.transaction.id, text: text, amount: Number(amount) } })


    setText("")
    setAmount("")


  }


  useEffect(() => {
    setText(edit.transaction.text)
    setAmount(edit.transaction.amount)
  }, [edit])
  return (
    <form onSubmit={handleSubmit} className='border border-gray-300 shadow-xl p-4'>
      <input value={text} onChange={(e) => setText(e.target.value)} className='border border-gray-500 p-2 w-full my-1' type="text" placeholder='Enter Transaction Details..' />
      <input value={amount} onChange={(e) => setAmount(e.target.value)} className='border border-gray-500 p-2 w-full my-1' type="text" placeholder='Enter Transaction Amount..' />
      <button type='submit' className='bg-emerald-500 mt-4 w-full p-2 text-white font-bold hover:bg-emerald-600'>Save Transaction</button>
      <button onClick={() => dispatch({ type: "HANDLE_FORM" })} type='button' className='bg-red-500 mt-4 w-full p-2 text-white font-bold hover:bg-red-600'>Cancel</button>
    </form>
  )
}

export default Form