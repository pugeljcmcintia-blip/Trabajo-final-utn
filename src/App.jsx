import React from 'react'
import { Route, Routes } from 'react-router'
import HomeScreen from './Screens/HomeScreen'
import NotFoundScreen from './Screens/NotFoundScreen'
import ContactDetailScreen from './Screens/ContactDetailScreen'
import { ContactDetailContextProvider } from './Context/ContactDetailContext'

export default function App() {
  return (
    <Routes>
      <Route path='/' element={<HomeScreen />} />

      <Route element={<ContactDetailContextProvider />}>
        <Route path='/contact/:contact_id' element={<ContactDetailScreen />} />
      </Route>

      <Route path='/*' element={<NotFoundScreen />} />
    </Routes>
  )
}
