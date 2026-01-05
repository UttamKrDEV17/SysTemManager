import React from 'react'
import MainLayout from "./components/layout/MainLayout"
import Home from './pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Error from './pages/Error'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path='*' element={<Error />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App