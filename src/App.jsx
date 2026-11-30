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
        <h2>What OS Do You Use?</h2>
        <div className='card-container'>
          <div className='card'>
            <img src={windowsLogo}/>
            <button>Windows</button>
          </div>
          <div className='card'>
            <img src={macLogo}/>
            <button>macOS</button>
          </div>
          <div className='card'>
            <img src={linuxLogo}/>
            <button>Linux</button>
          </div>
        </div>
      </main>
    </>
  )
}

export default App
