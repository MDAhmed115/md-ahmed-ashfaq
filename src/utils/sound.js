// Audio controller using the user's real sound effects:
//   /audio/wind-loop.mp3    -> Ambient looping wind outside Room 115
//   /audio/metallic-key.mp3 -> Metallic key pickup & insert
//   /audio/heavy-door.mp3   -> Heavy steel door unlocking / opening

let windAudio = null;
let windFadeTimer = null;

function playOneShot(src, volume = 0.7, muted = false) {
  if (muted || typeof window === "undefined") return;
  try {
    const audio = new Audio(src);
    audio.volume = volume;
    audio.play().catch(() => {});
  } catch {
    // Ignore autoplay or decode issues silently
  }
}

export function startWindAmbience(muted = false) {
  if (typeof window === "undefined") return;
  if (!windAudio) {
    windAudio = new Audio("/audio/wind-loop.mp3");
    windAudio.loop = true;
    windAudio.preload = "auto";
    windAudio.volume = 0;
  }
  if (windFadeTimer) {
    clearInterval(windFadeTimer);
    windFadeTimer = null;
  }

  windAudio.muted = muted;
  windAudio.play().catch(() => {});

  const targetVol = 0.32;
  windFadeTimer = setInterval(() => {
    if (!windAudio) return;
    if (windAudio.volume < targetVol - 0.02) {
      windAudio.volume = Math.min(targetVol, windAudio.volume + 0.025);
    } else {
      windAudio.volume = targetVol;
      clearInterval(windFadeTimer);
      windFadeTimer = null;
    }
  }, 60);
}

export function setWindMuted(muted) {
  if (windAudio) {
    windAudio.muted = muted;
    if (!muted && windAudio.paused) {
      windAudio.play().catch(() => {});
    }
  }
}

export function stopWindAmbience() {
  if (!windAudio) return;
  if (windFadeTimer) {
    clearInterval(windFadeTimer);
    windFadeTimer = null;
  }
  const ref = windAudio;
  windFadeTimer = setInterval(() => {
    if (ref.volume > 0.03) {
      ref.volume = Math.max(0, ref.volume - 0.04);
    } else {
      ref.volume = 0;
      ref.pause();
      clearInterval(windFadeTimer);
      windFadeTimer = null;
    }
  }, 45);
}

export function playKeyPickup(muted = false) {
  playOneShot("/audio/metallic-key.mp3", 0.65, muted);
}

export function playKeyInsert(muted = false) {
  playOneShot("/audio/key-insert.mp3", 0.85, muted);
}

export function playUnlockTurn(muted = false) {
  // Subtle follow-up metallic lock clink
  playOneShot("/audio/metallic-key.mp3", 0.55, muted);
}

export function playHandleDown(muted = false) {
  // Handled crisply by the heavy door sound when unlatching
  playOneShot("/audio/heavy-door.mp3", 0.45, muted);
}

export function playDoorOpen(muted = false) {
  playOneShot("/audio/heavy-door.mp3", 0.85, muted);
}

export function playClickSound(muted = false) {
  playOneShot("/audio/ui-click.mp3", 0.55, muted);
}

export function playPaperRustle(muted = false) {
  playOneShot("/audio/paper-rustle.mp3", 0.72, muted);
}

export function playFolderOpen(muted = false) {
  playOneShot("/audio/folder-open.mp3", 0.78, muted);
}

export function playFolderClose(muted = false) {
  playOneShot("/audio/folder-close.mp3", 0.78, muted);
}
