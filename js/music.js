/**
 * WeddingMusicEngine — Web Audio Indian & Garhwali Folk Synthesizer + Optional MP3 Support
 * Default Track 1: "Heri Pheri (Garhwali Maangal Geet)" in 6/8 Pahadi Dadra rhythm.
 */
(function (global) {
  'use strict';

  // Resonant Pahadi / Bilawal tonic (D4 = 293.66 Hz)
  const SA = 293.66;
  const SWARA = {
    P_: SA * 0.75,
    D_: SA * (27 / 32),
    N_: SA * (15 / 16),
    S: SA,
    R: SA * (9 / 8),
    g: SA * (6 / 5),
    G: SA * (5 / 4),
    m: SA * (4 / 3),
    M: SA * (45 / 32),
    P: SA * (3 / 2),
    D: SA * (5 / 3),
    N: SA * (15 / 8),
    S2: SA * 2,
    R2: SA * 2 * (9 / 8),
    G2: SA * 2 * (5 / 4),
    P2: SA * 3
  };

  const TRACKS = [
    {
      id: 'heri-pheri',
      title: 'Heri Pheri (Garhwali Song)',
      subtitle: 'Maangal Geet • Pahadi Flute & Dholki',
      bpm: 112,
      instrument: 'pahadi-ensemble',
      drone: true,
      percussion: 'dadra-dholki',
      // 6/8 Garhwali Maangal Geet contour ("Heri pheri baiyaan pakad le...")
      melody: [
        // Phrase 1: "Heri pheri baiyaan pakad le..."
        ['S', 1], ['R', 0.5], ['G', 1.5], ['P', 1], ['D', 0.5], ['P', 1.5],
        ['G', 1], ['R', 0.5], ['G', 1], ['R', 0.5], ['S', 1.5], ['D_', 1.5],
        // Phrase 2: "Heri pheri baiyaan pakad le..." (echo higher)
        ['S', 1], ['R', 0.5], ['G', 1.5], ['P', 1], ['D', 0.5], ['S2', 1.5],
        ['D', 1], ['P', 0.5], ['G', 1], ['R', 0.5], ['S', 3],
        // Verse 1: "Pailo fero pher laadi..."
        ['P', 1], ['P', 0.5], ['D', 1.5], ['S2', 1], ['S2', 0.5], ['R2', 1.5],
        ['S2', 1], ['D', 0.5], ['P', 1.5], ['G', 1], ['P', 0.5], ['D', 1.5],
        ['P', 1], ['G', 0.5], ['R', 1.5], ['G', 1], ['R', 0.5], ['S', 1.5],
        // Verse 2: "Dujo fero pher laadi bwe babu ki pyari..."
        ['G', 1], ['P', 0.5], ['D', 1.5], ['P', 1], ['G', 0.5], ['R', 1.5],
        ['S', 1], ['R', 0.5], ['G', 1], ['R', 0.5], ['S', 1], ['D_', 0.5], ['S', 1.5],
        ['P_', 1], ['D_', 0.5], ['S', 1.5], ['R', 1], ['G', 0.5], ['P', 1.5],
        ['G', 1], ['R', 0.5], ['S', 3], ['S', 1.5]
      ]
    },
    {
      id: 'pahadi-flute',
      title: 'Garhwal Hills Bansuri',
      subtitle: 'Raag Pahadi • Soft Flute & Chimes',
      bpm: 76,
      instrument: 'bansuri',
      drone: true,
      percussion: 'chime',
      melody: [
        ['S', 1.5], ['R', 0.5], ['G', 2], ['P', 1.5], ['D', 0.5], ['P', 2],
        ['G', 1], ['R', 1], ['S', 1], ['D_', 1], ['P_', 1.5], ['D_', 0.5], ['S', 2],
        ['G', 1.5], ['P', 0.5], ['D', 2], ['S2', 2], ['D', 1], ['P', 1],
        ['G', 1.5], ['m', 0.5], ['G', 1], ['R', 1], ['S', 3], ['R', 1],
        ['G', 1], ['P', 1], ['D', 1.5], ['S2', 0.5], ['R2', 2], ['S2', 2],
        ['D', 1], ['P', 1], ['G', 1], ['R', 1], ['S', 4]
      ]
    },
    {
      id: 'yaman',
      title: 'Shehnai Mangala Tune',
      subtitle: 'Raag Yaman • Shehnai & Santoor',
      bpm: 80,
      instrument: 'shehnai',
      drone: true,
      percussion: 'dadra-dholki',
      melody: [
        ['N_', 1], ['R', 1], ['G', 1.5], ['M', 0.5], ['P', 2],
        ['M', 1], ['G', 1], ['R', 1.5], ['S', 2.5],
        ['P', 1], ['D', 1], ['N', 1], ['S2', 2],
        ['N', 1], ['D', 1], ['P', 1.5], ['M', 0.5], ['G', 2],
        ['G', 1], ['M', 1], ['P', 1], ['N', 1], ['D', 1], ['P', 1],
        ['M', 1], ['G', 1], ['R', 1], ['G', 1], ['R', 1], ['S', 3]
      ]
    }
  ];

  class WeddingMusicEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.reverbNode = null;
      this.dryGain = null;
      this.wetGain = null;
      this.droneNodes = [];
      this.isPlaying = false;
      this.trackIndex = 0;
      this.stepIndex = 0;
      this.nextNoteTime = 0;
      this.schedulerTimer = null;
      this.volume = 0.72;
      this.lastLeadFreq = null;
      this.beatCount = 0;
      this.customAudio = null;
      this.customTitle = null;
      this.onChange = null;
    }

    initContext() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') {
          this.ctx.resume();
        }
        return;
      }

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume * 0.58;
      this.masterGain.connect(this.ctx.destination);

      this.dryGain = this.ctx.createGain();
      this.dryGain.gain.value = 0.75;
      this.dryGain.connect(this.masterGain);

      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.value = 0.4;
      this.reverbNode = this.createReverb(2.5, 2.7);
      this.reverbNode.connect(this.wetGain);
      this.wetGain.connect(this.masterGain);
    }

    createReverb(duration, decay) {
      const rate = this.ctx.sampleRate;
      const length = Math.floor(rate * duration);
      const impulse = this.ctx.createBuffer(2, length, rate);
      for (let ch = 0; ch < 2; ch++) {
        const data = impulse.getChannelData(ch);
        let last = 0;
        for (let i = 0; i < length; i++) {
          const env = Math.pow(1 - i / length, decay);
          const white = Math.random() * 2 - 1;
          last = last * 0.68 + white * 0.32;
          data[i] = last * env;
        }
      }
      const convolver = this.ctx.createConvolver();
      convolver.buffer = impulse;
      return convolver;
    }

    routeToMix(node) {
      node.connect(this.dryGain);
      node.connect(this.reverbNode);
    }

    startDrone() {
      this.stopDrone();
      const now = this.ctx.currentTime;
      const droneFreqs = [SWARA.S * 0.5, SWARA.P_, SWARA.S];
      const droneGains = [0.065, 0.048, 0.036];

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 520;

      const droneMaster = this.ctx.createGain();
      droneMaster.gain.setValueAtTime(0.0001, now);
      droneMaster.gain.exponentialRampToValueAtTime(1, now + 1.5);
      filter.connect(droneMaster);
      this.routeToMix(droneMaster);

      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.value = 0.18;
      lfoGain.gain.value = 85;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start(now);

      this.droneNodes.push(lfo, droneMaster, filter);

      droneFreqs.forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        osc.type = idx === 1 ? 'triangle' : 'sawtooth';
        osc.frequency.value = f;
        const g = this.ctx.createGain();
        g.gain.value = droneGains[idx];
        osc.connect(g);
        g.connect(filter);
        osc.start(now);
        this.droneNodes.push(osc, g);
      });
    }

    stopDrone() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      this.droneNodes.forEach((n) => {
        try {
          if (typeof n.stop === 'function') n.stop(now + 0.08);
          n.disconnect();
        } catch (_) {
          // ignore
        }
      });
      this.droneNodes = [];
    }

    playBansuriNote(freq, startTime, duration, gainLevel = 0.2) {
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      osc.type = 'sine';
      overtone.type = 'sine';

      const prev = this.lastLeadFreq || freq;
      osc.frequency.setValueAtTime(prev, startTime);
      osc.frequency.exponentialRampToValueAtTime(freq, startTime + Math.min(0.08, duration * 0.22));
      overtone.frequency.setValueAtTime(prev * 2, startTime);
      overtone.frequency.exponentialRampToValueAtTime(freq * 2, startTime + Math.min(0.08, duration * 0.22));

      const overtoneGain = this.ctx.createGain();
      overtoneGain.gain.value = 0.14;

      const vib = this.ctx.createOscillator();
      const vibGain = this.ctx.createGain();
      vib.frequency.value = 4.9;
      vibGain.gain.setValueAtTime(0, startTime);
      vibGain.gain.linearRampToValueAtTime(freq * 0.007, startTime + duration * 0.35);
      vib.connect(vibGain);
      vibGain.connect(osc.frequency);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, startTime);
      env.gain.linearRampToValueAtTime(gainLevel, startTime + 0.08);
      env.gain.setValueAtTime(gainLevel * 0.85, startTime + Math.max(0.1, duration - 0.12));
      env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(env);
      overtone.connect(overtoneGain);
      overtoneGain.connect(env);
      this.routeToMix(env);

      osc.start(startTime);
      overtone.start(startTime);
      vib.start(startTime);
      osc.stop(startTime + duration + 0.04);
      overtone.stop(startTime + duration + 0.04);
      vib.stop(startTime + duration + 0.04);
      this.lastLeadFreq = freq;
    }

    playMandolinPluck(freq, startTime, duration) {
      [1, 1.003].forEach((detune) => {
        const osc = this.ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq * detune, startTime);

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(3200, startTime);
        filter.frequency.exponentialRampToValueAtTime(900, startTime + Math.min(1.2, duration + 0.4));

        const env = this.ctx.createGain();
        env.gain.setValueAtTime(0.0001, startTime);
        env.gain.linearRampToValueAtTime(0.11, startTime + 0.01);
        env.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(0.65, duration + 0.35));

        osc.connect(filter);
        filter.connect(env);
        this.routeToMix(env);
        osc.start(startTime);
        osc.stop(startTime + Math.max(0.7, duration + 0.4));
      });
    }

    playShehnaiNote(freq, startTime, duration) {
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc2.type = 'triangle';

      const prev = this.lastLeadFreq || freq;
      osc1.frequency.setValueAtTime(prev, startTime);
      osc1.frequency.exponentialRampToValueAtTime(freq, startTime + Math.min(0.1, duration * 0.24));
      osc2.frequency.setValueAtTime(prev * 1.002, startTime);
      osc2.frequency.exponentialRampToValueAtTime(freq * 1.002, startTime + Math.min(0.1, duration * 0.24));

      const formant = this.ctx.createBiquadFilter();
      formant.type = 'bandpass';
      formant.frequency.value = 1100;
      formant.Q.value = 1.1;

      const lowpass = this.ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 2100;

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, startTime);
      env.gain.linearRampToValueAtTime(0.15, startTime + 0.08);
      env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc1.connect(formant);
      osc2.connect(lowpass);
      formant.connect(lowpass);
      lowpass.connect(env);
      this.routeToMix(env);

      osc1.start(startTime);
      osc2.start(startTime);
      osc1.stop(startTime + duration + 0.04);
      osc2.stop(startTime + duration + 0.04);
      this.lastLeadFreq = freq;
    }

    playDadraDholki(startTime, step) {
      const patternStep = step % 6;
      const isBass = patternStep === 0 || patternStep === 3;
      const isTap = patternStep === 2 || patternStep === 4 || patternStep === 5;
      if (!isBass && !isTap) return;

      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      const f = isBass ? 148 : 255;
      osc.frequency.setValueAtTime(f * 1.4, startTime);
      osc.frequency.exponentialRampToValueAtTime(f * 0.72, startTime + 0.12);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, startTime);
      env.gain.linearRampToValueAtTime(isBass ? 0.13 : 0.06, startTime + 0.008);
      env.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.2);

      osc.connect(env);
      this.routeToMix(env);
      osc.start(startTime);
      osc.stop(startTime + 0.22);
    }

    playTempleChime() {
      this.initContext();
      const now = this.ctx.currentTime;
      [
        { f: 587.33, a: 0.1, d: 2.3 },
        { f: 1174.66, a: 0.065, d: 1.9 },
        { f: 1756.0, a: 0.035, d: 1.4 }
      ].forEach((p) => {
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(p.f, now);
        const env = this.ctx.createGain();
        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(p.a, now + 0.015);
        env.gain.exponentialRampToValueAtTime(0.0001, now + p.d);
        osc.connect(env);
        this.routeToMix(env);
        osc.start(now);
        osc.stop(now + p.d + 0.05);
      });
    }

    schedule() {
      if (!this.isPlaying || this.customAudio) return;
      const track = TRACKS[this.trackIndex];
      const secPerBeat = 60 / track.bpm;

      while (this.nextNoteTime < this.ctx.currentTime + 0.35) {
        const [swaraKey, beats] = track.melody[this.stepIndex];
        const freq = SWARA[swaraKey] || SWARA.S;
        const dur = beats * secPerBeat;

        if (track.instrument === 'pahadi-ensemble') {
          this.playBansuriNote(freq, this.nextNoteTime, dur * 0.96, 0.21);
          this.playMandolinPluck(freq, this.nextNoteTime, dur * 0.85);
          if (beats >= 1.5) {
            this.playMandolinPluck(freq * 1.5, this.nextNoteTime + secPerBeat * 0.5, dur * 0.6);
          }
        } else if (track.instrument === 'shehnai') {
          this.playShehnaiNote(freq, this.nextNoteTime, dur * 0.95);
          if (beats >= 2) {
            this.playMandolinPluck(freq * 2, this.nextNoteTime + secPerBeat * 0.5, dur * 0.55);
          }
        } else {
          this.playBansuriNote(freq, this.nextNoteTime, dur * 0.96, 0.2);
        }

        if (track.percussion === 'dadra-dholki') {
          this.playDadraDholki(this.nextNoteTime, this.beatCount);
        }
        this.beatCount++;
        this.nextNoteTime += dur;
        this.stepIndex = (this.stepIndex + 1) % track.melody.length;
      }

      this.schedulerTimer = window.setTimeout(() => this.schedule(), 85);
    }

    loadCustomFile(file) {
      if (!file) return;
      this.pause();
      if (this.customAudio) {
        URL.revokeObjectURL(this.customAudio.src);
      }
      const url = URL.createObjectURL(file);
      const audio = new Audio(url);
      audio.loop = true;
      audio.volume = this.volume;
      this.customAudio = audio;
      this.customTitle = file.name.replace(/\.[^.]+$/, '');
      this.play();
    }

    clearCustomFile() {
      if (this.customAudio) {
        this.customAudio.pause();
        URL.revokeObjectURL(this.customAudio.src);
        this.customAudio = null;
        this.customTitle = null;
      }
    }

    play() {
      if (this.customAudio) {
        this.isPlaying = true;
        this.customAudio.volume = this.volume;
        this.customAudio.play();
        this.notify();
        return;
      }
      this.initContext();
      if (this.isPlaying) return;
      this.isPlaying = true;
      this.lastLeadFreq = null;
      this.nextNoteTime = this.ctx.currentTime + 0.08;
      if (TRACKS[this.trackIndex].drone) {
        this.startDrone();
      }
      this.schedule();
      this.notify();
    }

    pause() {
      if (this.customAudio) {
        this.isPlaying = false;
        this.customAudio.pause();
        this.notify();
        return;
      }
      if (!this.isPlaying) return;
      this.isPlaying = false;
      if (this.schedulerTimer) {
        clearTimeout(this.schedulerTimer);
        this.schedulerTimer = null;
      }
      this.stopDrone();
      this.notify();
    }

    toggle() {
      if (this.isPlaying) {
        this.pause();
      } else {
        this.play();
      }
      return this.isPlaying;
    }

    switchTrack(delta) {
      this.clearCustomFile();
      this.trackIndex = (this.trackIndex + delta + TRACKS.length) % TRACKS.length;
      this.stepIndex = 0;
      this.beatCount = 0;
      this.lastLeadFreq = null;
      if (this.isPlaying) {
        if (!this.ctx) this.initContext();
        this.startDrone();
        this.nextNoteTime = this.ctx.currentTime + 0.08;
        this.schedule();
      }
      this.notify();
    }

    setVolume(pct) {
      this.volume = Math.max(0, Math.min(1, pct / 100));
      if (this.customAudio) {
        this.customAudio.volume = this.volume;
      }
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(this.volume * 0.58, this.ctx.currentTime, 0.04);
      }
    }

    getCurrentTrack() {
      if (this.customAudio) {
        return {
          id: 'custom',
          title: this.customTitle || 'Heri Pheri MP3',
          subtitle: 'Custom Garhwali Audio'
        };
      }
      return TRACKS[this.trackIndex];
    }

    notify() {
      if (typeof this.onChange === 'function') {
        this.onChange({
          isPlaying: this.isPlaying,
          track: this.getCurrentTrack()
        });
      }
    }
  }

  global.WeddingMusicEngine = WeddingMusicEngine;
})(window);
