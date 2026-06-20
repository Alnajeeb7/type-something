// ---------- ELEMENT REFERENCES ----------
const displayWrapper = document.getElementById('displayWrapper');
const displayArea    = document.getElementById('displayArea');
const displayText    = document.getElementById('displayText');
const textInput      = document.getElementById('textInput');
const updateBtn      = document.getElementById('updateBtn');
const inputBar       = document.getElementById('inputBar');
const modeLabel      = document.getElementById('modeLabel');

const fontFamilySel  = document.getElementById('fontFamily');
const fontSizeRange  = document.getElementById('fontSize');
const fontSizeVal    = document.getElementById('fontSizeVal');
const textColorInput = document.getElementById('textColor');
const bgColorInput   = document.getElementById('bgColor');
const displayModeSel = document.getElementById('displayMode');
const scrollSpeedRange = document.getElementById('scrollSpeed');
const speedVal        = document.getElementById('speedVal');
const alignModeSel   = document.getElementById('alignMode');
const boldToggle      = document.getElementById('boldToggle');
const italicToggle    = document.getElementById('italicToggle');
const fullscreenBtn   = document.getElementById('fullscreenBtn');
const toggleInputBtn  = document.getElementById('toggleInputBtn');

const settingsBtn      = document.getElementById('settingsBtn');
const settingsPanel    = document.getElementById('settingsPanel');
const settingsOverlay  = document.getElementById('settingsOverlay');
const closeSettingsBtn = document.getElementById('closeSettingsBtn');

const timerBtn          = document.getElementById('timerBtn');
const timerOverlay      = document.getElementById('timerOverlay');
const timerModal        = document.getElementById('timerModal');
const timerMinutesInput = document.getElementById('timerMinutes');
const timerSecondsInput = document.getElementById('timerSeconds');
const timerCancelBtn    = document.getElementById('timerCancelBtn');
const timerStartBtn     = document.getElementById('timerStartBtn');
const timerCountdownScreen = document.getElementById('timerCountdownScreen');
const timerControls        = document.getElementById('timerControls');
const presetBtns           = document.querySelectorAll('.preset-btn');
const timerPauseBtn     = document.getElementById('timerPauseBtn');
const timerResetBtn     = document.getElementById('timerResetBtn');
const timerCloseBtn     = document.getElementById('timerCloseBtn');

const timerDigits          = document.getElementById('timerDigits');
const timerControlsToggleBtn = document.getElementById('timerControlsToggleBtn');

const timerSettingsToggleBtn = document.getElementById('timerSettingsToggleBtn');
const timerSettingsBar       = document.getElementById('timerSettingsBar');
const timerSettingsCloseBtn  = document.getElementById('timerSettingsCloseBtn');
const timerFontFamilySel     = document.getElementById('timerFontFamily');
const timerFontSizeRange     = document.getElementById('timerFontSize');
const timerSizeVal           = document.getElementById('timerSizeVal');

const MODE_LABELS = {
  'static': 'Static',
  'scroll-h': 'Scroll H',
  'scroll-v': 'Teleprompter'
};

// ---------- STATE ----------
let state = {
  text: 'Type something below…',
  font: fontFamilySel.value,
  size: fontSizeRange.value,
  textColor: textColorInput.value,
  bgColor: bgColorInput.value,
  mode: displayModeSel.value,
  speed: scrollSpeedRange.value,
  align: alignModeSel.value,
  bold: false,
  italic: false
};

// ---------- CORE RENDER ----------
function render() {
  displayText.textContent = state.text;

  displayText.style.fontFamily = state.font;
  displayText.style.fontSize = state.size + 'px';
  displayText.style.color = state.textColor;
  displayText.style.fontWeight = state.bold ? '800' : '600';
  displayText.style.fontStyle = state.italic ? 'italic' : 'normal';
  displayWrapper.style.background = state.bgColor;

  displayArea.style.justifyContent =
    state.align === 'left' ? 'flex-start' :
    state.align === 'right' ? 'flex-end' : 'center';
  displayText.style.textAlign = state.align;

  displayText.classList.remove('static', 'scroll-h', 'scroll-v');
  displayArea.classList.remove('scroll-v-wrapper');
  displayText.style.animation = 'none';
  displayText.style.left = '';
  displayText.style.top = '';

  void displayText.offsetWidth;

  if (state.mode === 'static') {
    displayText.classList.add('static');
  } else if (state.mode === 'scroll-h') {
    displayText.classList.add('scroll-h');
    const duration = 31 - state.speed;
    displayText.style.animation = `scrollLeft ${duration}s linear infinite`;
  } else if (state.mode === 'scroll-v') {
    displayArea.classList.add('scroll-v-wrapper');
    displayText.classList.add('scroll-v');
    const duration = (31 - state.speed) * 1.2;
    displayText.style.animation = `scrollUp ${duration}s linear infinite`;
  }

  modeLabel.textContent = MODE_LABELS[state.mode];
  fontSizeVal.textContent = state.size;
  speedVal.textContent = state.speed;
}

// ---------- INPUT HANDLING ----------
function updateTextFromInput() {
  const val = textInput.value.trim();
  state.text = val.length ? val : 'Type something below…';
  render();
}

updateBtn.addEventListener('click', updateTextFromInput);

textInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    updateTextFromInput();
  }
});

textInput.addEventListener('input', () => {
  textInput.style.height = 'auto';
  textInput.style.height = Math.min(textInput.scrollHeight, 100) + 'px';
});

// ---------- SETTINGS PANEL ----------
function openSettings() {
  settingsPanel.classList.add('open');
  settingsOverlay.classList.add('open');
}
function closeSettings() {
  settingsPanel.classList.remove('open');
  settingsOverlay.classList.remove('open');
}
settingsBtn.addEventListener('click', openSettings);
closeSettingsBtn.addEventListener('click', closeSettings);
settingsOverlay.addEventListener('click', closeSettings);

// ---------- TOOLBAR / PANEL FIELD EVENTS ----------
fontFamilySel.addEventListener('change', e => { state.font = e.target.value; render(); });
fontSizeRange.addEventListener('input', e => { state.size = e.target.value; render(); });
textColorInput.addEventListener('input', e => { state.textColor = e.target.value; render(); });
bgColorInput.addEventListener('input', e => { state.bgColor = e.target.value; render(); });
displayModeSel.addEventListener('change', e => { state.mode = e.target.value; render(); });
scrollSpeedRange.addEventListener('input', e => { state.speed = e.target.value; render(); });
alignModeSel.addEventListener('change', e => { state.align = e.target.value; render(); });
boldToggle.addEventListener('change', e => { state.bold = e.target.checked; render(); });
italicToggle.addEventListener('change', e => { state.italic = e.target.checked; render(); });

// ---------- FULLSCREEN ----------
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.();
    document.body.classList.add('fullscreen-mode');
  } else {
    document.exitFullscreen?.();
    document.body.classList.remove('fullscreen-mode');
  }
}
fullscreenBtn.addEventListener('click', toggleFullscreen);

document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement) {
    document.body.classList.remove('fullscreen-mode');
  }
});

// ---------- TOGGLE INPUT BAR ----------
let inputHidden = false;
function toggleInputBar() {
  inputHidden = !inputHidden;
  inputBar.classList.toggle('hidden', inputHidden);
  displayWrapper.classList.toggle('input-hidden', inputHidden);
  toggleInputBtn.textContent = inputHidden ? '⌨' : '⌨';
  toggleInputBtn.style.opacity = inputHidden ? '0.5' : '1';
}
toggleInputBtn.addEventListener('click', toggleInputBar);

// ---------- KEYBOARD SHORTCUTS (desktop) ----------
document.addEventListener('keydown', (e) => {
  const typing = document.activeElement === textInput;

  if (e.key.toLowerCase() === 'f' && !typing) {
    e.preventDefault();
    toggleFullscreen();
  }

  if (e.key === 'ArrowUp' && !typing) {
    e.preventDefault();
    fontSizeRange.value = Math.min(300, Number(fontSizeRange.value) + 5);
    state.size = fontSizeRange.value;
    render();
  }

  if (e.key === 'ArrowDown' && !typing) {
    e.preventDefault();
    fontSizeRange.value = Math.max(20, Number(fontSizeRange.value) - 5);
    state.size = fontSizeRange.value;
    render();
  }

  if (e.code === 'Space' && !typing) {
    e.preventDefault();
    const anim = displayText.style.animationPlayState;
    displayText.style.animationPlayState = anim === 'paused' ? 'running' : 'paused';
  }
});

// ---------- TIMER ----------
let timerTotalSeconds = 0;   // total set duration
let timerRemaining = 0;      // seconds left
let timerInterval = null;
let timerPaused = false;
let lastDigitsStr = '';      // tracks the digit string currently rendered (e.g. "0500" or "10500")
let digitCells = [];         // array of {el, current, next} in display order, indexed by digit position

function openTimerModal() {
  timerOverlay.classList.add('open');
  timerModal.classList.add('open');
}
function closeTimerModal() {
  timerOverlay.classList.remove('open');
  timerModal.classList.remove('open');
}

timerBtn.addEventListener('click', openTimerModal);
timerCancelBtn.addEventListener('click', closeTimerModal);
timerOverlay.addEventListener('click', closeTimerModal);

presetBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    timerMinutesInput.value = btn.dataset.mins;
    timerSecondsInput.value = 0;
  });
});

// Returns { digits: "HMMSS" or "MMSS", parts: [count of digits before each colon] }
function getTimeParts(totalSec) {
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;

  if (h > 0) {
    const hStr = h.toString(); // hours not zero-padded on the leading digit, natural length
    const mStr = m.toString().padStart(2, '0');
    const sStr = s.toString().padStart(2, '0');
    return { segments: [hStr, mStr, sStr] };
  } else {
    const mStr = m.toString().padStart(2, '0');
    const sStr = s.toString().padStart(2, '0');
    return { segments: [mStr, sStr] };
  }
}

// Build (or rebuild) the digit-cell DOM to match the given segments array, e.g. ["05","09","42"]
function buildDigitDOM(segments) {
  timerDigits.innerHTML = '';
  digitCells = [];

  segments.forEach((seg, segIdx) => {
    if (segIdx > 0) {
      const colon = document.createElement('span');
      colon.className = 'digit-colon';
      colon.textContent = ':';
      timerDigits.appendChild(colon);
    }
    [...seg].forEach(ch => {
      const group = document.createElement('span');
      group.className = 'digit-group';
      const cell = document.createElement('span');
      cell.className = 'digit-cell';
      const current = document.createElement('span');
      current.className = 'digit-inner digit-current';
      current.textContent = ch;
      const next = document.createElement('span');
      next.className = 'digit-inner digit-next';
      next.textContent = ch;
      cell.appendChild(current);
      cell.appendChild(next);
      group.appendChild(cell);
      timerDigits.appendChild(group);
      digitCells.push({ cell, current, next, value: ch });
    });
  });

  fitDigitsToScreen(segments);
}

// Scale the digit row's base font-size so it always spans close to full width,
// regardless of whether we're showing MM:SS (4 digits) or H:MM:SS (5+ digits)
function fitDigitsToScreen(segments) {
  const digitCount = segments.join('').length;
  const colonCount = segments.length - 1;
  const totalEm = digitCount * 0.62 + colonCount * 0.3;
  const isDesktop = window.innerWidth >= 700;
  if (isDesktop) {
    const px = Math.min(220, Math.round((1100 / totalEm)));
    timerDigits.style.setProperty('--timer-base-size', `${px}px`);
  } else {
    const vw = Math.min(34, +(92 / totalEm).toFixed(1));
    timerDigits.style.setProperty('--timer-base-size', `${vw}vw`);
  }
}

// Update digit cells to a new segments array, flipping only the digits that changed.
// If the digit COUNT differs from what's currently built (e.g. crossing the 1-hour mark), rebuild from scratch.
function renderDigits(segments, animate) {
  const flatDigits = segments.join('').split('');

  if (flatDigits.length !== digitCells.length) {
    buildDigitDOM(segments);
    return;
  }

  flatDigits.forEach((ch, i) => {
    const dc = digitCells[i];
    if (dc.value === ch) return;
    if (!animate) {
      dc.cell.classList.remove('flipping');
      dc.current.textContent = ch;
      dc.next.textContent = ch;
      dc.value = ch;
      return;
    }
    dc.next.textContent = ch;
    dc.cell.classList.add('flipping');
    dc.current.addEventListener('transitionend', function handler() {
      dc.current.removeEventListener('transitionend', handler);
      dc.cell.classList.remove('flipping');
      dc.current.textContent = ch;
    }, { once: true });
    dc.value = ch;
  });
}

function updateCountdownDisplay(animate = true) {
  const { segments } = getTimeParts(timerRemaining);
  renderDigits(segments, animate);

  const isWarning = timerRemaining <= 10 && timerRemaining > 0;
  timerCountdownScreen.classList.toggle('warning', isWarning);
}

window.addEventListener('resize', () => {
  if (!timerCountdownScreen.classList.contains('open')) return;
  const { segments } = getTimeParts(timerRemaining);
  fitDigitsToScreen(segments);
});

function tickTimer() {
  if (timerPaused) return;
  timerRemaining--;
  if (timerRemaining <= 0) {
    timerRemaining = 0;
    updateCountdownDisplay();
    clearInterval(timerInterval);
    timerInterval = null;
    timerCountdownScreen.classList.add('warning');
    return;
  }
  updateCountdownDisplay();
}

function startTimer() {
  const mins = Math.max(0, parseInt(timerMinutesInput.value, 10) || 0);
  const secs = Math.max(0, parseInt(timerSecondsInput.value, 10) || 0);
  timerTotalSeconds = mins * 60 + secs;
  if (timerTotalSeconds <= 0) return;

  timerRemaining = timerTotalSeconds;
  timerPaused = false;
  closeTimerModal();

  updateCountdownDisplay(false); // hard-set, no animation on first paint
  timerCountdownScreen.classList.remove('warning');

  timerCountdownScreen.classList.add('open');
  timerPauseBtn.textContent = '⏸';

  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(tickTimer, 1000);

  // go fullscreen for an authentic countdown feel
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  }
}
timerStartBtn.addEventListener('click', startTimer);

function togglePauseTimer() {
  if (timerRemaining <= 0) return;
  timerPaused = !timerPaused;
  timerPauseBtn.textContent = timerPaused ? '▶' : '⏸';
}
timerPauseBtn.addEventListener('click', togglePauseTimer);

function resetTimer() {
  timerRemaining = timerTotalSeconds;
  timerPaused = false;
  timerPauseBtn.textContent = '⏸';
  updateCountdownDisplay(false);
  timerCountdownScreen.classList.remove('warning');
  if (!timerInterval) {
    timerInterval = setInterval(tickTimer, 1000);
  }
}
timerResetBtn.addEventListener('click', resetTimer);

function closeCountdownScreen() {
  timerCountdownScreen.classList.remove('open');
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}
timerCloseBtn.addEventListener('click', closeCountdownScreen);

// ---------- TIMER CONTROLS HIDE/SHOW ----------
let timerControlsHidden = false;
function toggleTimerControls() {
  timerControlsHidden = !timerControlsHidden;
  timerControls.classList.toggle('hidden', timerControlsHidden);
  timerControlsToggleBtn.classList.toggle('flipped', timerControlsHidden);
}
timerControlsToggleBtn.addEventListener('click', toggleTimerControls);

// ---------- TIMER DISPLAY SETTINGS (font / size while running) ----------
function openTimerSettings() {
  timerSettingsBar.classList.add('open');
}
function closeTimerSettings() {
  timerSettingsBar.classList.remove('open');
}
timerSettingsToggleBtn.addEventListener('click', () => {
  timerSettingsBar.classList.contains('open') ? closeTimerSettings() : openTimerSettings();
});
timerSettingsCloseBtn.addEventListener('click', closeTimerSettings);

timerFontFamilySel.addEventListener('change', e => {
  timerDigits.style.fontFamily = e.target.value;
});

timerFontSizeRange.addEventListener('input', e => {
  const pct = e.target.value;
  timerSizeVal.textContent = pct;
  timerDigits.style.setProperty('--timer-scale', (pct / 100).toFixed(2));
});

// initialize timer display font to match selector default
timerDigits.style.fontFamily = timerFontFamilySel.value;

// ---------- INITIAL RENDER ----------
render();