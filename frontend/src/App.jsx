import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CreatePage from './pages/CreatePage'
import EditPage from './pages/EditPage'
import Navigation from './components/Navigation'
import { Toaster } from 'sonner'


const App = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-800 dark:text-gray-100 transition-colors duration-300">
      <Navigation/>
      <Toaster />
      <main className="container mx-auto p-4 md:p-6">
        <Routes>
          <Route path='/' element ={<HomePage/>}/>
          <Route path='/edit/:id' element={<EditPage />} />
          <Route path='/create' element ={<CreatePage/>}/>
        </Routes>
      </main>
    </div>
  )
}

export default App
