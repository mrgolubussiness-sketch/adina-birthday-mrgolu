import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { audioPlayer } from '@/lib/audio';

export default function ReadyScreen({ onYes }: { onYes: () => void }) {
  const [noCount, setNoCount] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });

  const handleNoClick = () => {
    setNoCount(prev => prev + 1);
    // Move away to a random nearby spot, at least 50px away from the center
    const randomX = (Math.random() > 0.5 ? 1 : -1) * (50 + Math.random() * 80);
    const randomY = (Math.random() > 0.5 ? 1 : -1) * (50 + Math.random() * 80);
    setNoPos({ x: randomX, y: randomY });
  };

  const handleYesClick = () => {
    audioPlayer.init(); // Initialize audio context directly on user gesture
    onYes();
  };

  const noMessages = [
    "No",
    "Are you sure?",
    "Wait, what?",
    "Barfi pls",
    "You can't say no!",
    "Okay fine..."
  ];

  return (
    <motion.div
      className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-background px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div 
        className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6 shadow-sm border border-white/50"
        animate={{ scale: [1, 1.05, 1], rotate: [0, 5, -5, 0] }}
        transition={{ repeat: Infinity, duration: 3 }}
      >
        <Sparkles className="w-6 h-6 text-primary" />
      </motion.div>
      
      <h2 className="text-3xl md:text-4xl text-foreground mb-4 font-serif text-center">
        Are you ready to open this?
      </h2>
      <p className="text-muted-foreground font-sans text-sm md:text-base tracking-wide mb-12 text-center max-w-sm">
        (I spent way too long on this so you better be)
      </p>

      <div className="flex items-center justify-center gap-4 md:gap-6 w-full max-w-sm relative h-20">
        <motion.button
          onClick={handleYesClick}
          className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-sans font-medium tracking-wide shadow-md hover:shadow-lg transition-shadow whitespace-nowrap z-20"
          animate={{ scale: 1 + noCount * 0.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {noCount > 3 ? "YES!!!" : "Yes"}
        </motion.button>

        <motion.button
          onClick={handleNoClick}
          className="px-8 py-3 rounded-full bg-white text-foreground font-sans font-medium tracking-wide shadow-sm border border-border hover:bg-secondary transition-colors whitespace-nowrap z-10"
          animate={{
            x: noPos.x,
            y: noPos.y,
            scale: Math.max(0, 1 - noCount * 0.2),
            opacity: noCount >= 5 ? 0 : 1
          }}
          style={{
            pointerEvents: noCount >= 5 ? 'none' : 'auto'
          }}
        >
          {noMessages[Math.min(noCount, noMessages.length - 1)]}
        </motion.button>
      </div>
    </motion.div>
  );
}