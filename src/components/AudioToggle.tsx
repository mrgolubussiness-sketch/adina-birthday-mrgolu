import { Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { audioPlayer } from '@/lib/audio';
import { motion } from 'framer-motion';

export default function AudioToggle() {
  const [isMuted, setIsMuted] = useState(audioPlayer.isMuted);

  const handleToggle = () => {
    setIsMuted(audioPlayer.toggleMute());
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.5 }}
      onClick={handleToggle}
      className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-white shadow-lg border border-border flex items-center justify-center text-primary hover:bg-secondary transition-colors"
      aria-label={isMuted ? "Unmute song" : "Mute song"}
    >
      {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
    </motion.button>
  );
}
