import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LockScreenProps {
  onUnlock: () => void;
}

export default function LockScreen({ onUnlock }: LockScreenProps) {
  const [passcode, setPasscode] = useState('');
  const [isError, setIsError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const CORRECT_PASSCODE = '2007';

  useEffect(() => {
    if (passcode.length === 4) {
      if (passcode === CORRECT_PASSCODE) {
        setIsSuccess(true);
        setTimeout(() => {
          onUnlock();
        }, 1200); // Wait for success animation
      } else {
        setIsError(true);
        setTimeout(() => {
          setPasscode('');
          setIsError(false);
        }, 600);
      }
    }
  }, [passcode, onUnlock]);

  const handlePress = (num: string) => {
    if (passcode.length < 4 && !isError && !isSuccess) {
      setPasscode(prev => prev + num);
    }
  };

  const handleDelete = () => {
    if (passcode.length > 0 && !isError && !isSuccess) {
      setPasscode(prev => prev.slice(0, -1));
    }
  };

  return (
    <motion.div 
      className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-background px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="w-full max-w-sm mx-auto flex flex-col items-center">
        
        <motion.div 
          className="mb-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6 shadow-sm border border-white/50">
            <Lock className={cn("w-6 h-6 text-primary transition-all duration-500", isSuccess && "text-green-500")} />
          </div>
          <h1 className="text-3xl md:text-4xl text-foreground mb-2">A Secret Place</h1>
          <p className="text-muted-foreground font-sans text-sm md:text-base tracking-wide">Enter the passcode to unlock</p>
        </motion.div>

        {/* Dots */}
        <div className={cn("flex gap-4 mb-12", isError && "animate-shake")}>
          {[0, 1, 2, 3].map((index) => (
            <div 
              key={index}
              className={cn(
                "w-4 h-4 rounded-full transition-all duration-300",
                passcode.length > index ? "bg-primary scale-110" : "bg-border",
                isSuccess && passcode.length > index && "bg-green-400"
              )}
            />
          ))}
        </div>

        {/* Keypad */}
        <motion.div 
          className="grid grid-cols-3 gap-x-6 gap-y-4 md:gap-y-6 w-full max-w-[280px]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button
              key={num}
              onClick={() => handlePress(num.toString())}
              disabled={isSuccess || isError}
              className="w-16 h-16 md:w-20 md:h-20 rounded-full mx-auto flex items-center justify-center text-2xl font-serif text-foreground hover:bg-secondary active:scale-95 transition-all duration-200"
            >
              {num}
            </button>
          ))}
          <div className="w-16 h-16 md:w-20 md:h-20" /> {/* Empty spot */}
          <button
            onClick={() => handlePress('0')}
            disabled={isSuccess || isError}
            className="w-16 h-16 md:w-20 md:h-20 rounded-full mx-auto flex items-center justify-center text-2xl font-serif text-foreground hover:bg-secondary active:scale-95 transition-all duration-200"
          >
            0
          </button>
          <button
            onClick={handleDelete}
            disabled={isSuccess || isError || passcode.length === 0}
            className="w-16 h-16 md:w-20 md:h-20 rounded-full mx-auto flex items-center justify-center text-sm font-sans tracking-wider text-muted-foreground hover:bg-secondary active:scale-95 transition-all duration-200"
          >
            DEL
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
