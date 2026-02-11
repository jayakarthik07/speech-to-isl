import { initAvatarScene } from "./avatar.js";
import { SignEngine } from "./SignEngine.js";
import { HAMNOSYS_ACTIONS } from "./hamnosysMap.js";

// ================= CONFIG & DOM =================
const API_URL = "http://127.0.0.1:5000";
const outputEl = document.getElementById("output");
const hamnosysEl = document.getElementById("hamnosys-output"); // FIXED: correct ID
const animStatus = document.getElementById("anim-status");
const container = document.getElementById("avatar-container");
const btnMicStart = document.getElementById("btn-mic-start");
const btnMicStop = document.getElementById("btn-mic-stop");
const textInput = document.getElementById("text-input");
const btnSend = document.getElementById("btn-send");

let mediaRecorder, audioChunks = [], signEngine, islDictionary = null, isPlaying = false;

// ================= FINGER SPELLING MAP =================
const ISL_FINGER_SPELL = {
  a: "hamfist hampalml", b: "hamflathand hampalmf", c: "hamcee hampalmr",
  d: "hamindex hampalml", e: "hamfist hampalmd", f: "hampinch hampalmf",
  g: "hamindex hampalmr", h: "hamfinger2 hampalmd", i: "hamthumbup hampalml",
  j: "hamthumbup hampalml hammovedown", k: "hamfinger2 hampalml",
  l: "hamindex hampalml", m: "hamfist hampalmd", n: "hamfist hampalmd",
  o: "hamcee hampalmf", p: "hamindex hampalmd", q: "hampinch hampalmd",
  r: "hamfinger2 hampalmf", s: "hamfist hampalmf", t: "hamfist hampalml",
  u: "hamfinger2 hampalmf", v: "hamfinger2 hampalmf", w: "hamflathand hampalmf",
  x: "hamindex hampalmr", y: "hamthumbup hampalmf", z: "hamindex hampalmf hammovedown"
};

// ================= DICTIONARY =================
async function loadDictionary() {
  try {
    const res = await fetch("/isl_dictionary.json");
    if (res.ok) {
      islDictionary = await res.json();
      console.log(`📖 Loaded ${Object.keys(islDictionary).length} signs`);
    }
  } catch (e) {
    console.warn("Local Dictionary Missing. Using backend.");
  }
}

function localTextToHamnosys(text) {
  if (!islDictionary) return null;
  const words = text.toLowerCase().replace(/[^\w\s]/g, " ").trim().split(/\s+/);
  const results = [], matched = [], unmatched = [];

  for (const word of words) {
    if (!word) continue;
    if (islDictionary[word]) {
      results.push(islDictionary[word].hamnosys);
      matched.push(word);
    } else {
      const spelled = [];
      let canSpell = true;
      for (const char of word) {
        if (ISL_FINGER_SPELL[char]) spelled.push(ISL_FINGER_SPELL[char]);
        else { canSpell = false; break; }
      }
      if (canSpell && spelled.length > 0) {
        results.push(spelled.join(","));
        matched.push(`${word}(spelled)`);
      } else unmatched.push(word);
    }
  }
  if (results.length === 0) return null;
  return { text, hamnosys: results.join(","), matched };
}

// ================= TRANSLATE =================
window.sendText = async function () {
  const text = textInput.value.trim();
  if (!text) {
    alert("Please enter some text!");
    return;
  }

  console.log("🔵 Translating text:", text);
  if (outputEl) outputEl.textContent = "Translating...";
  if (animStatus) animStatus.textContent = "Processing...";
  if (hamnosysEl) hamnosysEl.textContent = "—";

  // 1. LOCAL LOOKUP
  const local = localTextToHamnosys(text);
  if (local && local.hamnosys) {
    console.log("✅ Found in local dictionary:", local);
    if (outputEl) outputEl.innerHTML = `${text} <small style="color:#00d4aa">(${local.matched.join(", ")})</small>`;
    if (hamnosysEl) hamnosysEl.textContent = local.hamnosys;
    playHamnosys(local.hamnosys);
    return;
  }

  // 2. BACKEND FALLBACK
  try {
    const fd = new FormData();
    fd.append("text", text);
    const res = await fetch(`${API_URL}/speech`, { method: "POST", body: fd });
    
    if (!res.ok) {
      throw new Error(`Server error: ${res.status}`);
    }
    
    const data = await res.json();
    console.log("📡 Backend response:", data);
    
    if (outputEl) outputEl.textContent = data.text || text;
    if (hamnosysEl) hamnosysEl.textContent = data.hamnosys || "Not found in dictionary";
    
    if (data.hamnosys) {
      playHamnosys(data.hamnosys);
    } else {
      if (animStatus) animStatus.textContent = "Word not found in dictionary";
    }
  } catch (e) {
    console.error("❌ Translation error:", e);
    if (outputEl) outputEl.textContent = "Error: " + e.message;
    if (animStatus) animStatus.textContent = "Error";
  }
};

// ================= PLAYER =================
async function playHamnosys(hamnosysStr) {
  if (!signEngine) {
    console.error("❌ SignEngine not initialized!");
    if (animStatus) animStatus.textContent = "Error: Engine not ready";
    return;
  }
  
  if (isPlaying) {
    console.warn("⚠️ Already playing animation");
    return;
  }

  isPlaying = true;
  console.log("🎬 Playing HamNoSys:", hamnosysStr);
  
  if (animStatus) {
    animStatus.style.color = "#00d4aa";
    animStatus.textContent = "Avatar Signing...";
  }

  try {
    const groups = hamnosysStr.split(",");
    console.log(`📋 Animation has ${groups.length} groups`);

    for (let i = 0; i < groups.length; i++) {
      const group = groups[i].trim();
      if (!group) continue;
      
      console.log(`🎯 Group ${i + 1}/${groups.length}: "${group}"`);
      const symbols = group.split(/\s+/);

      // Reset Pose
      signEngine.resetAll();
      await sleep(200);

      // Play Symbols
      let foundAction = false;
      for (const sym of symbols) {
        if (HAMNOSYS_ACTIONS[sym]) {
          console.log(`  ✓ Executing: ${sym}`);
          HAMNOSYS_ACTIONS[sym](signEngine);
          foundAction = true;
        } else {
          console.warn(`  ⚠️ Unknown symbol: ${sym}`);
        }
      }

      if (!foundAction) {
        console.warn(`⚠️ No actions found for group: ${group}`);
      }

      // Pause based on complexity
      const pauseTime = symbols.length <= 2 ? 1000 : 1800;
      console.log(`  ⏸️ Pausing ${pauseTime}ms`);
      await sleep(pauseTime);
    }

    console.log("✅ Animation complete");
    if (animStatus) animStatus.textContent = "Done ✅";
    
    setTimeout(() => {
      signEngine.resetAll();
      if (animStatus) {
        animStatus.textContent = "Idle";
        animStatus.style.color = "#666";
      }
    }, 1500);

  } catch (e) {
    console.error("❌ Animation error:", e);
    if (animStatus) animStatus.textContent = "Error during animation";
  } finally {
    isPlaying = false;
  }
}

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

// ================= INIT =================
async function init() {
  console.log("🚀 Initializing application...");
  
  if (outputEl) outputEl.textContent = "Loading avatar...";
  if (animStatus) animStatus.textContent = "Loading...";
  
  try {
    // Load dictionary and avatar in parallel
    const [_, avatarResult] = await Promise.all([
      loadDictionary(),
      initAvatarScene(container)
    ]);
    
    console.log("✅ Avatar scene loaded");
    
    // Initialize SignEngine
    signEngine = new SignEngine({ model: avatarResult.model });
    
    // Check bone count
    const count = Object.keys(signEngine.bones).length;
    console.log(`✅ SignEngine initialized with ${count} bones`);
    
    if (count === 0) {
      throw new Error("No bones found in model! Check bone mapping.");
    }
    
    if (outputEl) outputEl.textContent = `System Ready (${count} bones mapped)`;
    if (animStatus) animStatus.textContent = "Idle";

    // Setup buttons
    if (btnSend) btnSend.onclick = window.sendText;
    if (btnMicStart) btnMicStart.onclick = window.startRecording;
    if (btnMicStop) btnMicStop.onclick = window.stopRecording;
    
    // Enable text input enter key
    if (textInput) {
      textInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          window.sendText();
        }
      });
    }

    console.log("✅ System ready!");

  } catch (e) {
    console.error("❌ Initialization error:", e);
    if (outputEl) outputEl.textContent = "Error: " + e.message;
    if (animStatus) animStatus.textContent = "Failed to load";
  }
}

// ================= MIC RECORDING =================
window.startRecording = async function () {
  console.log("🎤 Starting recording...");
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream);
    audioChunks = [];
    
    mediaRecorder.ondataavailable = e => audioChunks.push(e.data);
    mediaRecorder.onstop = () => {
      const blob = new Blob(audioChunks, { type: "audio/webm" });
      sendAudio(blob);
    };
    
    mediaRecorder.start();
    
    if (btnMicStart) {
      btnMicStart.disabled = true;
      btnMicStart.classList.add("recording");
    }
    if (btnMicStop) btnMicStop.disabled = false;
    if (outputEl) outputEl.textContent = "🎤 Listening...";
    
    console.log("✅ Recording started");
  } catch (e) {
    console.error("❌ Microphone error:", e);
    if (outputEl) outputEl.textContent = "Microphone access denied";
    alert("Microphone access denied. Please allow microphone access.");
  }
};

window.stopRecording = function () {
  console.log("⏹️ Stopping recording...");
  if (mediaRecorder && mediaRecorder.state !== "inactive") {
    mediaRecorder.stop();
  }
  if (btnMicStart) {
    btnMicStart.disabled = false;
    btnMicStart.classList.remove("recording");
  }
  if (btnMicStop) btnMicStop.disabled = true;
};

async function sendAudio(blob) {
  console.log("📤 Sending audio to backend...");
  if (outputEl) outputEl.textContent = "Processing audio...";
  if (animStatus) animStatus.textContent = "Transcribing...";
  
  const fd = new FormData();
  fd.append("audio", blob, "recording.webm");
  
  try {
    const res = await fetch(`${API_URL}/speech`, { method: "POST", body: fd });
    
    if (!res.ok) {
      throw new Error(`Server error: ${res.status}`);
    }
    
    const data = await res.json();
    console.log("📡 Transcription result:", data);
    
    if (outputEl) outputEl.textContent = data.text || "No speech detected";
    if (hamnosysEl) hamnosysEl.textContent = data.hamnosys || "Not found";
    
    if (data.hamnosys) {
      playHamnosys(data.hamnosys);
    } else {
      if (animStatus) animStatus.textContent = "No sign found";
    }
  } catch (e) {
    console.error("❌ Audio processing error:", e);
    if (outputEl) outputEl.textContent = "Error: " + e.message;
    if (animStatus) animStatus.textContent = "Error";
  }
}

// Start the application
init();