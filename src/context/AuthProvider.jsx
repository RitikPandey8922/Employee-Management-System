import React, { createContext, useEffect, useState } from 'react'
import { getLocalStroage } from '../utils/LocalStorage'

export const AuthContext = createContext()

const AuthProvider = ({children}) => {
  const [userData, setUserData] = useState([])

  useEffect(() => {
    const loadEmployees = async () => {
      try {
        const response = await fetch('/api/employees')
        if (!response.ok) throw new Error('Failed to load employees')
        const data = await response.json()
        setUserData(data.employees || [])
      } catch (error) {
        console.warn('Using local storage fallback for employees:', error.message)
        const { employees } = getLocalStroage()
        setUserData(employees || [])
      }
    }

    loadEmployees()
  }, [])

  return (
    <div>
      <AuthContext.Provider value={[userData, setUserData]}>
        {children}
      </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider