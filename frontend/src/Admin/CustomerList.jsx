import React from 'react'
import './CustomerList.css'

const CustomerList = () => {
  return (
   <>
   <div className='customer-list-container'>
    <h1 className='customer-list-title'>Customer List</h1>
    <div className='customer-list-search'>
        <input type="text" placeholder='search by name' />
        <button>search</button>
    </div>
    <div className='customer-list-shop'>
        <h3>shop</h3>
    </div>
   </div>
   </>
  )
}

export default CustomerList
