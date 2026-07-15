import { useState } from 'react';
import LockScreen from './components/LockScreen';
import ReadyScreen from './components/ReadyScreen';
import Celebration from './components/Celebration';
import { AnimatePresence } from 'framer-motion';

type Step = 'lock' | 'ready' | 'celebration';

function App() {
  const [step, setStep] = useState<Step>('lock');

  return (
    <div className="min-h-[100dvh] w-full bg-background overflow-hidden relative selection:bg-primary/20">
      <AnimatePresence mode="wait">
        {step === 'lock' && (
          <LockScreen key="lock" onUnlock={() => setStep('ready')} />
        )}
        {step === 'ready' && (
          <ReadyScreen key="ready" onYes={() => setStep('celebration')} />
        )}
        {step === 'celebration' && (
          <Celebration key="celebration" />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
