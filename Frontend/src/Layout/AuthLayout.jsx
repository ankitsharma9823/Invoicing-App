import Sidebar from '../Component/Sidebar'
import React from 'react'
import { Outlet } from 'react-router-dom'

const AuthLayout = () => {
  return (
    <div>
            <Outlet />
    </div>
  )
}

export default AuthLayout