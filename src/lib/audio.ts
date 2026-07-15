class BirthdayAudio {
  ctx: AudioContext | null = null;
  masterGain: GainNode | null = null;
  isMuted: boolean = false;
  isPlaying: boolean = false;

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return;
    }
    
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return; // Fallback for unsupported browsers

    this.ctx = new AudioContextClass();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.2; // soft volume
    this.masterGain.connect(this.ctx.destination);
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.isMuted ? 0 : 0.2,
        this.ctx.currentTime,
        0.05
      );
    }
    return this.isMuted;
  }

  play() {
    this.init();
    if (!this.ctx || this.isPlaying) return;
    
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    this.isPlaying = true;
    const t = this.ctx.currentTime;
    const bpm = 120; // 120 bpm gives a cheerful, steady pace
    const q = 60 / bpm;
    
    const notes = [
      // Happy birthday to you
      { f: 261.63, d: q*0.75 }, { f: 261.63, d: q*0.25 },
      { f: 293.66, d: q }, { f: 261.63, d: q },
      { f: 349.23, d: q }, { f: 329.63, d: q*2 },
      
      // Happy birthday to you
      { f: 261.63, d: q*0.75 }, { f: 261.63, d: q*0.25 },
      { f: 293.66, d: q }, { f: 261.63, d: q },
      { f: 392.00, d: q }, { f: 349.23, d: q*2 },
      
      // Happy birthday dear Adina
      { f: 261.63, d: q*0.75 }, { f: 261.63, d: q*0.25 },
      { f: 523.25, d: q }, { f: 440.00, d: q },
      { f: 349.23, d: q }, { f: 329.63, d: q }, { f: 293.66, d: q*2 },
      
      // Happy birthday to you
      { f: 466.16, d: q*0.75 }, { f: 466.16, d: q*0.25 },
      { f: 440.00, d: q }, { f: 349.23, d: q },
      { f: 392.00, d: q }, { f: 349.23, d: q*2 }
    ];

    let currentTime = t + 0.5; // slight delay before starting
    notes.forEach(note => {
      const osc = this.ctx!.createOscillator();
      const noteGain = this.ctx!.createGain();
      
      osc.type = 'triangle'; // pleasant, non-harsh tone
      osc.frequency.value = note.f;
      
      // ADSR envelope for a softer, plucky sound
      noteGain.gain.setValueAtTime(0, currentTime);
      noteGain.gain.linearRampToValueAtTime(1, currentTime + 0.05); // attack
      noteGain.gain.setValueAtTime(1, currentTime + note.d - 0.05); // sustain
      noteGain.gain.linearRampToValueAtTime(0, currentTime + note.d); // release
      
      osc.connect(noteGain);
      noteGain.connect(this.masterGain!);
      
      osc.start(currentTime);
      osc.stop(currentTime + note.d);
      
      currentTime += note.d;
    });

    setTimeout(() => {
      this.isPlaying = false;
    }, (currentTime - t) * 1000 + 500);
  }
}

export const audioPlayer = new BirthdayAudio();
