import React from 'react'
import Profile from './Profile'
import Filters from './Filters'

function Aside() {
  return (
    <div className='h-full w-full flex flex-col'>
        <Profile />
        <Filters />
    </div>
  )
}

export default Aside
