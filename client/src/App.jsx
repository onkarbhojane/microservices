import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Navbar } from './components/Navbar'
import { CreateSnippet } from './components/CreateSnippet'
function App() {
  return (
    <main className="container max-w-4xl mx-auto">
      <Navbar />
      <CreateSnippet />
    </main>
  )
}

export default App
