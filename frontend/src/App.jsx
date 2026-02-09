import { useState } from 'react'
import './App.css'
import GeneratePage from './components/generatepage'
import LandingPage from './components/landingpage'

function App() {
  const [showGenerate, setShowGenerate] = useState(false);

  return (
    <>
      {showGenerate ? (
        <GeneratePage />
      ) : (
        <LandingPage onGetStarted={() => setShowGenerate(true)} />
      )}
    </>
  )
}

export default App
