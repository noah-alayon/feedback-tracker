import { useState } from 'react'
import windowsLogo from './assets/windows.png'
import macLogo from './assets/mac.png'
import linuxLogo from './assets/linux.png'
import ButtonCard from './components/ButtonCard'
import StatsCard from './components/StatsCard'
import "./App.css"

function App() {
  const [windowsVote, setWindowsVote] = useState(0);
  const [macVote, setMacVote] = useState(0);
  const [linuxVote, setLinuxVote] = useState(0);
  const total = windowsVote + macVote + linuxVote;

  const windowsPercentage = ((windowsVote / total) * 100).toFixed(2);
  const macPercentage = ((macVote / total) * 100).toFixed(2);
  const linuxPercentage = ((linuxVote / total) * 100).toFixed(2);

  return (
    <>
      <header>
        <h1>feedback-tracker</h1>
      </header>
      <main>
        <h2>What OS Do You Use?</h2>
        <div className='card-container'>
          <ButtonCard
            image={windowsLogo}
            buttonText={'Windows'}
            onClick={() => setWindowsVote(windowsVote + 1)}
          />
          <ButtonCard
            image={macLogo}
            buttonText={'macOS'}
            onClick={() => setMacVote(macVote + 1)}
          />
          <ButtonCard
            image={linuxLogo}
            buttonText={'Linux'}
            onClick={() => setLinuxVote(linuxVote + 1)}
          />
        </div>
        <div className='card-container'>
          <StatsCard
            vote={windowsVote}
            percentage={windowsPercentage}
            os={"Windows"}
          />
          <StatsCard
            vote={macVote}
            percentage={macPercentage}
            os={"macOS"}
          />
          <StatsCard
            vote={linuxVote}
            percentage={linuxPercentage}
            os={"Linux"}
          />
        </div>
      </main>
    </>
  )
}

export default App
