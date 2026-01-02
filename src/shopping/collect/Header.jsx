import React from 'react'

const Header = () => {
  return (
    <div className='headersection'>
      <div className='left'>
        <div className='title'>
          <h2>Shopping Mall</h2>
        </div>
      </div>
      <div className='center'>
        <ul>
          <li>women</li>
          <li>men</li>
          <li>child</li>
          <li>watch</li>
        </ul>
      </div>
      <div className='search'>
        <input type='text' placeholder='search..' />
      </div>
      <div className='right'>
        <div className='signin'>
          signin / signup
        </div>
        <div className='cart'>
          cart
        </div>
      </div>
    </div>
  )
}

export default Header
