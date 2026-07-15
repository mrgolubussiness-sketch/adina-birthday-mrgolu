import { motion, Variants } from 'framer-motion';
import { useEffect } from 'react';
import Confetti from './Confetti';
import AudioToggle from './AudioToggle';
import { audioPlayer } from '@/lib/audio';
import { Moon, Star } from 'lucide-react';

// Assets
import catMatch1 from '@/assets/cat-match-1.jpg';
import catMatch2 from '@/assets/cat-match-2.jpg';
import oldPfpAnime from '@/assets/old-pfp-anime.jpg';
import oldPfpMirror from '@/assets/old-pfp-mirror.png';
import memoryFlowers from '@/assets/memory-flowers.jpg';
import discordProfile from '@/assets/discord-profile.png';
import goodnightChat from '@/assets/goodnight-chat.png';

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3
    }
  }
};

export default function Celebration() {
  useEffect(() => {
    // Play the song when the celebration page mounts
    audioPlayer.play();
  }, []);

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <AudioToggle />
      <Confetti />
      
      {/* Ambient background glows */}
      <div className="fixed top-0 left-0 w-[150vw] h-[100vh] bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[100vw] h-[100vh] bg-gradient-to-tl from-accent/30 via-transparent to-transparent pointer-events-none" />

      <main className="relative z-10 w-full max-w-3xl mx-auto px-6 py-24 md:py-32 flex flex-col gap-32">
        
        {/* HERO SECTION */}
        <motion.section 
          className="text-center pt-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="inline-block mb-6">
            <span className="text-xs uppercase tracking-[0.3em] text-primary font-medium">A very special day</span>
          </motion.div>
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl text-foreground mb-4 leading-[1.1]">
            Happy Birthday Adina 🎉🍰
          </motion.h1>
          <motion.div variants={fadeInUp} className="mb-8 flex flex-col items-center gap-1">
             <span className="text-xl md:text-2xl font-serif text-primary italic">aka Roses of Crown ✨</span>
          </motion.div>
          
          <motion.div variants={fadeInUp} className="w-16 h-[1px] bg-border mx-auto mt-12 mb-8" />
        </motion.section>

        {/* THE MESSAGE - Part 1 */}
        <motion.section 
          className="prose prose-lg mx-auto text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <p className="text-lg md:text-xl leading-relaxed text-foreground/80 font-serif">
            Looking back, it still feels so surreal how we met on Discord. You were the server owner—this popular girl running the place—and honestly, I thought it would be completely impossible for me to ever become your friend. 
          </p>
          <p className="text-lg md:text-xl leading-relaxed text-foreground/80 font-serif mt-6">
            But you surprised me. You were so incredibly polite, down-to-earth, and nice to me from day one. <span className="italic text-primary/90">Mujhe bilkul umeed nahi thi ke ek server owner itni humble aur sweet ho sakti hai.</span>
          </p>
        </motion.section>

        {/* IMAGE MOMENT - Cat Match */}
        <motion.section 
          className="w-full flex flex-col items-center gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="text-center mb-4">
            <h3 className="text-2xl font-serif text-foreground mb-2">Our First "We Match!"</h3>
            <p className="text-sm text-muted-foreground font-sans tracking-wide">The moment I knew we were besties.</p>
          </motion.div>
          <div className="flex flex-row justify-center items-center gap-4 md:gap-8 w-full">
            <motion.div variants={fadeInUp} whileHover={{ scale: 1.1, rotate: 0 }} whileTap={{ scale: 1.15, rotate: 0 }} className="w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden shadow-xl border-4 border-white rotate-[-6deg] transition-transform duration-500">
              <img src={catMatch1} alt="Matching Cat 1" className="w-full h-full object-cover" />
            </motion.div>
            <motion.div variants={fadeInUp} whileHover={{ scale: 1.1, rotate: 0 }} whileTap={{ scale: 1.15, rotate: 0 }} className="w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden shadow-xl border-4 border-white rotate-[6deg] transition-transform duration-500">
              <img src={catMatch2} alt="Matching Cat 2" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </motion.section>

        {/* THE MESSAGE - Part 2 */}
        <motion.section 
          className="prose prose-lg mx-auto text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <p className="text-lg md:text-xl leading-relaxed text-foreground/80 font-serif">
            Phir aahista aahista humari baat honi shuru hui aur pata hi nahi chala hum kab itne close aa gaye. I never, ever thought we would become this close. 
          </p>
          <p className="text-lg md:text-xl leading-relaxed text-foreground/80 font-serif mt-6">
            You were always good and kind to everyone, but somehow, we clicked on a whole different level and became besties. <span className="italic text-primary/90">Tum mere liye bohot special ho, and I honestly wish and pray that we always stay exactly like this, no matter what. ❤️</span>
          </p>
        </motion.section>

        {/* INSIDE JOKE SECTION */}
        <motion.section 
          className="mx-auto w-full max-w-2xl bg-secondary/50 rounded-3xl p-8 md:p-12 text-center shadow-sm border border-white/60 relative overflow-hidden"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -mr-10 -mt-10" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/40 rounded-full blur-2xl -ml-10 -mb-10" />
          
          <h3 className="text-2xl md:text-3xl font-serif text-foreground mb-4 relative z-10">
            By the way...
          </h3>
          <p className="text-base md:text-lg text-foreground/70 font-sans leading-relaxed relative z-10">
            I know I love teasing you by calling you by your sister's name. It's a terrible habit, but honestly? It's entirely because of your reaction. That little expression you make, followed by your cute laugh... it's literally the best part. I wouldn't trade it for anything.
          </p>
        </motion.section>

        {/* NOSTALGIA GALLERY */}
        <motion.section 
          className="w-full"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="text-center mb-10">
            <h3 className="text-3xl font-serif text-foreground mb-2">Eras of Adina</h3>
            <p className="text-sm text-muted-foreground font-sans tracking-wide">A tiny trip down memory lane.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <motion.div variants={fadeInUp} className="flex flex-col items-center gap-4">
              <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 1.12 }} className="w-full aspect-square rounded-2xl overflow-hidden shadow-lg border-4 border-white bg-white/50">
                <img src={oldPfpAnime} alt="Old PFP Anime" className="w-full h-full object-cover" />
              </motion.div>
              <span className="text-xs text-muted-foreground uppercase tracking-widest font-sans">The Anime Era</span>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex flex-col items-center gap-4 md:-translate-y-8">
              <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 1.12 }} className="w-full aspect-square rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white/50">
                <img src={memoryFlowers} alt="Roses for the Queen of Roses" className="w-full h-full object-cover" />
              </motion.div>
              <span className="text-xs text-primary uppercase tracking-widest font-sans font-medium">Queen of Roses</span>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex flex-col items-center gap-4">
              <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 1.12 }} className="w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-lg border-4 border-white bg-white/50">
                <img src={oldPfpMirror} alt="Old PFP Mirror" className="w-full h-full object-cover" />
              </motion.div>
              <span className="text-xs text-muted-foreground uppercase tracking-widest font-sans">The Mirror Era</span>
            </motion.div>
          </div>
        </motion.section>

        {/* LATE NIGHT CHATS MOMENT */}
        <motion.section 
          className="mx-auto w-full max-w-sm mt-8 relative"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="bg-white p-4 pb-6 md:p-5 md:pb-8 rounded-2xl shadow-xl border border-border/50 rotate-2 hover:rotate-0 transition-transform duration-500 relative z-10">
            {/* Cute celestial accents */}
            <div className="absolute -top-8 -right-6 text-primary/40 animate-float-delayed">
              <Moon size={44} strokeWidth={1.5} fill="currentColor" className="opacity-40" />
            </div>
            <div className="absolute -top-4 -left-6 text-accent animate-float">
              <Star size={28} fill="currentColor" />
            </div>
            <div className="absolute top-1/2 -right-10 text-primary/30 animate-float" style={{ animationDelay: '1s' }}>
              <Star size={20} fill="currentColor" />
            </div>

            <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 1.1 }} className="w-full rounded-xl overflow-hidden border border-border/50 bg-[#313338] mb-5 shadow-inner">
              <img src={goodnightChat} alt="Goodnight messages" className="w-full h-auto opacity-90 hover:opacity-100 transition-opacity" />
            </motion.div>
            
            <p className="font-serif text-xl md:text-2xl text-center text-foreground/90 italic px-2">
              imagine Waking up Daily just like this hehe 🤍
            </p>
          </motion.div>
        </motion.section>

        {/* THE PRAYER / CLOSING */}
        <motion.section 
          className="prose prose-lg mx-auto text-center mt-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <p className="text-lg md:text-xl leading-relaxed text-foreground/80 font-serif">
            On your special day, Adina, meri duaa hai ke Allah aapko dunya aur aakhirat ki har khushi naseeb kare. You are still a teenager with so many big dreams and studies ahead of you. 
          </p>
          <p className="text-lg md:text-xl leading-relaxed text-foreground/80 font-serif mt-6">
            May Allah grant you immense success in your exams, give you a bright and beautiful future, and bless you with health and happiness. Aap hamesha aise hi hansti muskurati raho. Have the happiest birthday, my bestie adina! 🎈 May all your duas come true this year. Ameen.
          </p>
        </motion.section>

        {/* FINAL GIFT MOMENT */}
        <motion.section 
          className="w-full flex flex-col items-center pb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} whileHover={{ scale: 1.06 }} whileTap={{ scale: 1.1 }} className="w-full max-w-sm aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-white mb-12 relative animate-float-delayed">
            <img src={discordProfile} alt="Where it all began" className="w-full h-full object-cover object-top" />
          </motion.div>

          <motion.div variants={fadeInUp} className="text-center">
            <p className="text-muted-foreground font-sans text-sm tracking-widest uppercase mb-4">Best Regards</p>
            <h2 className="text-4xl md:text-6xl font-serif text-primary italic">Arshad</h2>
            <p className="text-lg md:text-xl font-serif text-primary/70 italic mt-2">Aka Mr Golu</p>
            <p className="text-lg md:text-xl font-serif text-primary/70 italic">Not So Golu</p>
          </motion.div>
        </motion.section>

      </main>
    </div>
  );
}
