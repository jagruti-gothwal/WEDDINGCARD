/**
 * WeddingMusicEngine — Plays the wedding MP3 playlist from assets/
 * Supports Play/Pause, Next/Prev, auto-advance loop, volume control, and optional custom MP3.
 */
(function (global) {
  'use strict';

  const TRACKS = [
    {
      id: 'bindraja',
      title: 'Bindraja • Rajasthani Wedding',
      subtitle: 'Ismail Langa Group • Folk Song',
      file: 'BINDRAJA  बिंदराजा  ISMAIL LANGA GROUP  JAGIRDAR RV  RAJASTHANI WEDDING SONG.mp3'
    },
    {
      id: 'uttarakhandi-fusion',
      title: 'Uttarakhandi & Rajasthani Mashup',
      subtitle: 'Pahadi & Rajasthani Folk Fusion',
      file: 'Uttarakhandi & Rajasthani EDM Mashup _ Folk Fusion _ Pitamber Verma ,Ravindra Kandari ,Nikhil Bisht [NucF6y-eNqY].mp3'
    }
  ];

  class WeddingMusicEngine {
    constructor() {
      this.audio = new Audio();
      this.audio.preload = 'metadata';
      this.trackIndex = 0;
      this.volume = 0.72;
      this.audio.volume = this.volume;
      this.isPlaying = false;
      this.customTitle = null;
      this.customUrl = null;
      this.onChange = null;

      this.loadTrack(0, false);

      this.audio.addEventListener('ended', () => {
        if (this.customUrl) {
          this.audio.currentTime = 0;
          this.play();
        } else {
          this.switchTrack(1);
        }
      });

      this.audio.addEventListener('play', () => {
        this.isPlaying = true;
        this.notify();
      });

      this.audio.addEventListener('pause', () => {
        this.isPlaying = false;
        this.notify();
      });
    }

    loadTrack(index, autoplay) {
      this.clearCustom();
      this.trackIndex = (index + TRACKS.length) % TRACKS.length;
      const track = TRACKS[this.trackIndex];
      this.audio.src = 'assets/' + encodeURIComponent(track.file);
      this.audio.load();
      if (autoplay) {
        this.play();
      } else {
        this.notify();
      }
    }

    clearCustom() {
      if (this.customUrl) {
        URL.revokeObjectURL(this.customUrl);
        this.customUrl = null;
        this.customTitle = null;
      }
    }

    loadCustomFile(file) {
      if (!file) return;
      this.clearCustom();
      this.customUrl = URL.createObjectURL(file);
      this.customTitle = file.name.replace(/\.[^.]+$/, '');
      this.audio.src = this.customUrl;
      this.audio.load();
      this.play();
    }

    play() {
      this.audio.volume = this.volume;
      const promise = this.audio.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(() => {
          this.isPlaying = false;
          this.notify();
        });
      }
    }

    pause() {
      this.audio.pause();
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
      const wasPlaying = this.isPlaying;
      this.loadTrack(this.trackIndex + delta, true || wasPlaying);
    }

    setVolume(pct) {
      this.volume = Math.max(0, Math.min(1, pct / 100));
      this.audio.volume = this.volume;
    }

    playTempleChime() {
      // Optional subtle chime kept as no-op so real MP3 starts cleanly on user click
    }

    getCurrentTrack() {
      if (this.customUrl) {
        return {
          id: 'custom',
          title: this.customTitle || 'Custom Track',
          subtitle: 'Custom Audio'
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
