import { useState } from 'react';
import Home from './screens/Home';
import Tutorial from './screens/Tutorial';
import Learn from './screens/Learn';
import Drill from './screens/Drill';
import Round from './screens/Round';
import Levels from './screens/Levels';
import BurstMode from './screens/BurstMode';
import MultiHand from './screens/MultiHand';
import SpeedMode from './screens/SpeedMode';
import TrueCount from './screens/TrueCount';
import Live from './screens/Live';

export default function App() {
  const [screen, setScreen] = useState('home');
  const [levelNum, setLevelNum] = useState(null);

  const goHome   = () => { setScreen('home');   setLevelNum(null); };
  const goLevels = () => { setScreen('levels'); setLevelNum(null); };

  function navigate(s, num = null) {
    setScreen(s);
    setLevelNum(num);
  }

  // When playing a level, Back goes to Levels; otherwise Home.
  const levelBack = levelNum ? goLevels : goHome;

  return (
    <div>
      {screen === 'home'      && <Home       onStart={navigate} />}
      {screen === 'tutorial'  && <Tutorial   onBack={goHome} />}
      {screen === 'learn'     && <Learn      onBack={goHome} />}
      {screen === 'drill'     && <Drill      onBack={levelBack} levelNum={levelNum} />}
      {screen === 'round'     && <Round      onBack={levelBack} levelNum={levelNum} />}
      {screen === 'levels'    && <Levels     onBack={goHome} onNavigate={navigate} />}
      {screen === 'burst'     && <BurstMode  onBack={levelBack} levelNum={levelNum} />}
      {screen === 'multihand' && <MultiHand  onBack={levelBack} levelNum={levelNum} />}
      {screen === 'speed'     && <SpeedMode  onBack={levelBack} levelNum={levelNum} />}
      {screen === 'truecount' && <TrueCount  onBack={levelBack} levelNum={levelNum} />}
      {screen === 'live'      && <Live       onBack={goHome} />}
    </div>
  );
}
