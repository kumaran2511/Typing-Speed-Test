/* Flow: pick words -> draw each letter as a <span> -> on every keystroke,
   compare what was typed with the target -> colour letters + update stats. */

const WORDS = "the be to of and a in that have it for not on with he as you do at this but his by from they we say her she or an will my one all would there their what so up out if about who get which go me when make can like time no just him know take people into year your good some could them see other than then now look only come its over think also back after use two how our work first well way even new want because any these give day most".split(" ");
const CODE = "const let var return function => if else for while class public static void String int import async await console.log() array.map() SELECT FROM WHERE JOIN try catch throw new this null true false break continue switch case default {} [] ();".split(" ");

const $ = (id) => document.getElementById(id);
const textEl = $("text"), input = $("input");
let mode = "words", duration = 30;
let target = "", chars = [];
let state = "idle";          // idle -> running -> done
let startTime = 0, timer = null, keys = 0, mistakes = 0;

// ----- Setup a fresh test -----
function reset() {
  clearInterval(timer);
  state = "idle"; keys = 0; mistakes = 0; input.value = "";

  const pool = mode === "words" ? WORDS : CODE;
  const words = Array.from({ length: 150 }, () => pool[Math.floor(Math.random() * pool.length)]);
  target = words.join(" ");

  textEl.innerHTML = ""; chars = [];
  words.forEach((w, i) => {
    const wordEl = document.createElement("span");
    wordEl.className = "word";
    const piece = i < words.length - 1 ? w + " " : w;     // keep the space with its word
    for (const c of piece) {
      const s = document.createElement("span");
      s.textContent = c;                                  // textContent = safe
      wordEl.appendChild(s); chars.push(s);
    }
    textEl.appendChild(wordEl);
  });

  textEl.scrollTop = 0; paint("");
  $("time").textContent = duration; $("wpm").textContent = 0; $("acc").textContent = "100%";
  $("result").hidden = true; $("test").hidden = false;
  input.focus();
}

// ----- Colour every letter: correct, wrong, or not typed yet -----
function paint(typed) {
  chars.forEach((s, i) => {
    s.className = i < typed.length ? (typed[i] === target[i] ? "ok" : "bad") : "";
  });
  const cur = chars[typed.length];
  if (cur) {
    cur.classList.add("cur");
    const lh = parseFloat(getComputedStyle(textEl).lineHeight);
    textEl.scrollTop = Math.max(0, cur.parentElement.offsetTop - lh);   // keep current line in view
  }
}

// ----- Stats -----
function correctCount() {
  const typed = input.value; let n = 0;
  for (let i = 0; i < typed.length; i++) if (typed[i] === target[i]) n++;
  return n;
}
function elapsedSeconds() { return Math.min(duration, (Date.now() - startTime) / 1000); }
function currentWpm() {
  const minutes = Math.max(elapsedSeconds(), 1) / 60;
  return Math.round(correctCount() / 5 / minutes);       // 1 "word" = 5 characters
}
function accuracy() { return keys ? Math.round(((keys - mistakes) / keys) * 100) : 100; }

function tick() {
  const left = duration - elapsedSeconds();
  $("time").textContent = Math.ceil(Math.max(left, 0));
  $("wpm").textContent = currentWpm();
  $("acc").textContent = accuracy() + "%";
  if (left <= 0) finish();
}

// ----- End of test: show result + save best score -----
function finish() {
  if (state === "done") return;
  clearInterval(timer); state = "done";
  const wpm = currentWpm();

  const key = `typing-best-${mode}-${duration}`;
  let best = 0;
  try { best = Number(localStorage.getItem(key)) || 0; } catch (e) {}
  if (wpm > best) { best = wpm; try { localStorage.setItem(key, String(best)); } catch (e) {} }

  $("r-wpm").textContent = wpm;
  $("r-acc").textContent = accuracy() + "%";
  $("r-mis").textContent = mistakes;
  $("r-best").textContent = best;
  $("r-best-label").textContent = `best WPM (${mode}, ${duration}s)`;
  $("test").hidden = true; $("result").hidden = false;
  $("again").focus();
}

// ----- Events -----
input.addEventListener("input", (e) => {
  if (state === "done") return;
  if (state === "idle") { state = "running"; startTime = Date.now(); timer = setInterval(tick, 200); }

  const typed = input.value;
  if (e.inputType === "insertText" && e.data) {          // count real keystrokes, not backspaces
    keys++;
    if (e.data !== target[typed.length - 1]) mistakes++;
  }
  paint(typed);
  if (typed.length >= target.length) finish();
});

textEl.addEventListener("click", () => input.focus());
$("again").addEventListener("click", reset);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") reset(); });

function bindGroup(groupId, attr, apply) {
  document.querySelectorAll(`#${groupId} button`).forEach((btn) => {
    btn.addEventListener("click", () => {
      apply(btn.dataset[attr]);
      document.querySelectorAll(`#${groupId} button`).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      reset();
    });
  });
}
bindGroup("modes", "mode", (v) => (mode = v));
bindGroup("times", "time", (v) => (duration = Number(v)));

reset();