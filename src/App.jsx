import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/Employee.Dashboard'
import AdminDashboard from './components/Dashboard/Admin.Dashboard'
import { setLocalStroage } from './utils/LocalStorage'
import { AuthContext } from './context/AuthProvider'

const App = () => {
  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [userData] = useContext(AuthContext)

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')
    if (loggedInUser) {
      try {
        const parsed = JSON.parse(loggedInUser)
        setUser(parsed.role)
        setLoggedInUserData(parsed.data)
      } catch (err) {
        console.warn('Failed to parse loggedInUser from localStorage:', err)
        localStorage.removeItem('loggedInUser')
      }
    } else {
      setLocalStroage()
    }
  }, [])

  const handleLogin = async (email, password) => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })

      const result = await response.json()
      if (!response.ok) {
        throw new Error(result.message || 'Invalid credentials')
      }

      if (result.role === 'admin') {
        setUser('admin')
        setLoggedInUserData(result.data)
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin', data: result.data }))
        return
      }

      const employee = Array.isArray(userData) ? userData.find((entry) => entry.email === email) : undefined
      if (employee) {
        setUser('employee')
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: employee }))
        return
      }

      throw new Error('Employee not found')
    } catch (error) {
      alert(error.message)
    }
  }

  useEffect(() => {
    const stored = localStorage.getItem('loggedInUser')
    if (!stored) return

    try {
      const sessionUser = JSON.parse(stored)
      if (sessionUser && sessionUser.data) {
        const firstName = sessionUser.data.firstName
        const employee = Array.isArray(userData) ? userData.find((entry) => entry.firstName === firstName) : undefined
        if (employee) setLoggedInUserData(employee)
      }
    } catch (err) {
      console.warn('Failed to parse loggedInUser from localStorage:', err)
      localStorage.removeItem('loggedInUser')
    }
  }, [userData])

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user === 'admin' ? <AdminDashboard changeUser={setUser} /> : (user === 'employee' ? <EmployeeDashboard changeUser={setUser} data={loggedInUserData} /> : null)}
    </>
  )
}

export default App