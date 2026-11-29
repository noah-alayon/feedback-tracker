import { useState } from 'react'
import windowsLogo from './assets/windows.png'
import macLogo from './assets/mac.png'
import linuxLogo from './assets/linux.png'
import "./App.css"

function App() {
  return (
    <>
      <header>
        <h1>feedback-tracker</h1>
      </header>
      <main>
        <div className='card-container'>
          <div className='card'>
            <img src={windowsLogo}/>
          </div>
          <div className='card'>
            <img src={macLogo}/>
          </div>
          <div className='card'>
            <img src={linuxLogo}/>
          </div>
        </div>
      </main>
    </>
  )
}

export default App
