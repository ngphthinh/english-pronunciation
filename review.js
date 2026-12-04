const BASE_TOPICS = window.TOPIC_DATA.map(({ n, q }) => ({ name: n, questions: q }));
const $ = (id) => document.getElementById(id);
const KEY = "topic-review-v1";
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (_) {}
let topics = [...BASE_TOPICS, ...(saved.customTopics || [])];
let deck = [], index = 0, mode = "cards", score = 0, answered = false, hideAllQuestions = false, selected = new Set(BASE_TOPICS.map((_, i) => i));
const synth = window.speechSynthesis;
let voices = [], recognition = null;
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function loadVoices() {
  if (!synth) return;
  voices = synth.getVoices().filter(v => /^en/i.test(v.lang));
  const select = $("voice"), previous = select.value; select.replaceChildren();
  voices.forEach((v, i) => { const option = document.createElement("option"); option.value = i; option.textContent = `${v.name} (${v.lang})`; select.append(option); });
  const savedName = localStorage.getItem("sp-voice");
  let chosen = voices.findIndex(v => v.name === savedName);
  if (chosen < 0 && previous) chosen = Number(previous);
  if (chosen < 0) chosen = voices.findIndex(v => /en-US|en-GB/i.test(v.lang));
  if (chosen >= 0) select.value = chosen;
}
if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }
if (localStorage.getItem("sp-rate")) $("rate").value = localStorage.getItem("sp-rate");
$("voice").onchange = () => { const v = voices[$("voice").value]; if (v) localStorage.setItem("sp-voice", v.name); };
$("rate").onchange = () => localStorage.setItem("sp-rate", $("rate").value);
function say(text) {
  if (!synth) { speechStatus("Trình duyệt này không hỗ trợ đọc văn bản."); return; }
  synth.cancel(); const utterance = new SpeechSynthesisUtterance(text); const voice = voices[$("voice").value];
  if (voice) { utterance.voice = voice; utterance.lang = voice.lang; } else utterance.lang = "en-US";
  utterance.rate = Number($("rate").value); synth.speak(utterance);
}
function speechStatus(message, transcript = "", pct = null) {
  const box = $("speechFeedback"); box.hidden = false; box.classList.remove("listening"); box.replaceChildren();
  const title = document.createElement("p"); title.className = "match"; title.textContent = message; box.append(title);
  if (transcript) { const heard = document.createElement("p"); heard.className = "recognized"; heard.textContent = `Bạn nói: “${transcript}”`; box.append(heard); }
}
function compareSpeech(expected, actual) {
  const words = text => text.toLowerCase().replace(/[^a-z0-9\s']/g, " ").replace(/\b(can't|cannot)\b/g, "can not").replace(/n't\b/g, " not").replace(/'m\b/g, " am").replace(/'re\b/g, " are").replace(/'ve\b/g, " have").replace(/'ll\b/g, " will").replace(/'s\b/g, " is").split(/\s+/).filter(Boolean);
  const a = words(expected), b = words(actual), row = Array(b.length + 1).fill(0); let prev;
  for (let i = 1; i <= a.length; i++) { prev = row[0]; row[0] = 0; for (let j = 1; j <= b.length; j++) { const old = row[j]; row[j] = a[i - 1] === b[j - 1] ? prev + 1 : Math.max(row[j], row[j - 1]); prev = old; } }
  return a.length ? Math.round(row[b.length] / a.length * 100) : 0;
}
function practiceSpeech(expected) {
  if (!SR) { speechStatus("Trình duyệt chưa hỗ trợ nhận diện giọng nói. Hãy thử Chrome, Edge hoặc Safari."); return; }
  if (synth) synth.cancel();
  const box = $("speechFeedback"), rec = new SR(); recognition = rec;
  rec.lang = "en-US"; rec.continuous = false; rec.interimResults = false;
  box.hidden = false; box.classList.add("listening"); box.textContent = "Đang nghe… hãy trả lời bằng tiếng Anh.";
  rec.onresult = event => { const transcript = event.results[0][0].transcript; const pct = compareSpeech(expected, transcript); speechStatus(`Khớp ${pct}% với câu mẫu`, transcript); };
  rec.onerror = event => speechStatus(event.error === "not-allowed" ? "Chưa được cấp quyền micro. Hãy cho phép micro rồi thử lại." : "Không nhận diện được giọng nói. Hãy thử lại.");
  rec.onend = () => { recognition = null; };
  try { rec.start(); } catch (_) { speechStatus("Không thể mở micro. Hãy thử lại."); }
}
function stopSpeech() { if (synth) synth.cancel(); if (recognition) { try { recognition.abort(); } catch (_) {} recognition = null; } }
function persist() { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (_) {} }
function renderTopics() {
  const root = $("topics"); root.replaceChildren();
  topics.forEach((topic, i) => {
    const label = document.createElement("label"); label.className = "topic";
    const check = document.createElement("input"); check.type = "checkbox"; check.checked = selected.has(i);
    check.onchange = () => { check.checked ? selected.add(i) : selected.delete(i); updateCount(); };
    const copy = document.createElement("span"); copy.textContent = topic.name;
    const detail = document.createElement("small"); detail.textContent = `${topic.questions.length} câu hỏi`; copy.append(detail);
    label.append(check, copy); root.append(label);
  }); updateCount();
}
function updateCount() { const n = [...selected].reduce((sum, i) => sum + (topics[i]?.questions.length || 0), 0); $("questionCount").textContent = `${n} câu hỏi`; $("start").disabled = n === 0; }
$("selectAll").onclick = () => { selected = selected.size === topics.length ? new Set() : new Set(topics.map((_, i) => i)); renderTopics(); };
$("addTopic").onclick = () => {
  const input = $("customName"), question = $("customQuestion"), answer = $("customAnswer");
  const name = input.value.trim(), q = question.value.trim(), a = answer.value.trim();
  if (!name || !q || !a) { [input, question, answer].find(el => !el.value.trim())?.focus(); return; }
  const found = topics.findIndex(t => t.name.toLocaleLowerCase() === name.toLocaleLowerCase());
  if (found >= 0 && found < BASE_TOPICS.length) { input.focus(); return; }
  let topic = found >= 0 ? topics[found] : null;
  if (!topic) { topic = { name, questions: [] }; topics.push(topic); }
  if (topic.questions.some(pair => pair[0].toLocaleLowerCase() === q.toLocaleLowerCase())) { question.focus(); return; }
  topic.questions.push([q, a]); saved.customTopics = topics.slice(BASE_TOPICS.length); selected.add(topics.indexOf(topic)); input.value = question.value = answer.value = ""; renderTopics();
};
$("customAnswer").addEventListener("keydown", e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) $("addTopic").click(); });
document.querySelectorAll('input[name="mode"]').forEach(r => r.onchange = () => { mode = r.value; document.querySelectorAll(".mode").forEach(el => el.classList.toggle("selected", el.querySelector("input").checked)); });
function saveResult(item, correct) { const k = `${item.topic}|${item.q}`; saved.results ||= {}; saved.results[k] = { correct, at: Date.now() }; persist(); }
function updateProgress() { $("progress").textContent = `${Math.min(index + 1, deck.length)} / ${deck.length}`; $("progressBar").style.width = `${deck.length ? index / deck.length * 100 : 100}%`; }
function renderCard() {
  updateProgress(); const item = deck[index]; $("sessionTopic").textContent = item.topic;
  $("speechFeedback").hidden = true;
  $("cardContent").innerHTML = `<div class="question-wrap"><h2 class="question"></h2><button id="toggleQuestion" class="question-toggle" type="button" aria-pressed="false">Ẩn câu hỏi</button></div><div id="answerArea"></div>`;
  $("cardContent").querySelector(".question").textContent = item.q;
  const question = $("cardContent").querySelector(".question");
  question.classList.toggle("question-hidden", hideAllQuestions);
  $("toggleQuestion").textContent = hideAllQuestions ? "Hiện câu hỏi" : "Ẩn câu hỏi";
  $("toggleQuestion").setAttribute("aria-pressed", String(hideAllQuestions));
  $("toggleQuestion").onclick = event => {
    const hidden = question.classList.toggle("question-hidden");
    event.currentTarget.textContent = hidden ? "Hiện câu hỏi" : "Ẩn câu hỏi";
    event.currentTarget.setAttribute("aria-pressed", String(hidden));
  };
  const listenRow = document.createElement("div"); listenRow.className = "listen-row";
  const listenQuestion = document.createElement("button"); listenQuestion.type = "button"; listenQuestion.textContent = "🔊 Nghe câu hỏi"; listenQuestion.onclick = () => say(item.q);
  const listenAnswer = document.createElement("button"); listenAnswer.type = "button"; listenAnswer.textContent = "🔊 Nghe câu trả lời"; listenAnswer.onclick = () => say(item.a);
  const speak = document.createElement("button"); speak.type = "button"; speak.textContent = "🎙 Luyện phát âm"; speak.onclick = () => practiceSpeech(item.a);
  listenRow.append(listenQuestion, listenAnswer, speak); $("cardContent").prepend(listenRow);
  const actions = $("sessionActions"); actions.replaceChildren();
  if (mode === "cards") {
    const reveal = document.createElement("button"); reveal.className = "primary"; reveal.textContent = "Hiện câu trả lời"; reveal.onclick = () => {
      const area = $("answerArea"); area.innerHTML = '<p class="answer-label">Câu trả lời gợi ý</p><p class="answer"></p>'; area.querySelector(".answer").textContent = item.a; actions.replaceChildren();
      const again = document.createElement("button"); again.textContent = "Ôn lại"; again.onclick = () => { saveResult(item, false); next(); };
      const known = document.createElement("button"); known.className = "primary"; known.textContent = "Đã nhớ ✓"; known.onclick = () => { saveResult(item, true); next(); }; actions.append(again, known);
    }; actions.append(reveal);
  } else renderQuiz(item, actions);
}
function renderQuiz(item, actions) {
  const pool = topics.flatMap(t => t.questions.map(([q, a]) => ({ q, a }))).filter(x => x.a !== item.a);
  const distractors = pool.sort(() => Math.random() - .5).slice(0, 3).map(x => x.a);
  const choices = [...new Set([item.a, ...distractors])].sort(() => Math.random() - .5);
  const list = document.createElement("div"); list.className = "options";
  choices.forEach(choice => { const b = document.createElement("button"); b.className = "option"; b.textContent = choice; b.onclick = () => {
    if (answered) return; answered = true; const ok = choice === item.a; if (ok) score++; saveResult(item, ok); b.classList.add(ok ? "correct" : "wrong");
    if (!ok) [...list.children].find(x => x.textContent === item.a)?.classList.add("correct");
    const nextBtn = document.createElement("button"); nextBtn.className = "primary"; nextBtn.textContent = index === deck.length - 1 ? "Kết quả" : "Câu tiếp theo →"; nextBtn.onclick = next; actions.append(nextBtn);
  }; list.append(b); }); $("cardContent").append(list);
}
function next() { stopSpeech(); index++; answered = false; index >= deck.length ? showResult() : renderCard(); }
function showResult() { updateProgress(); $("progressBar").style.width = "100%"; $("sessionTopic").textContent = "HOÀN THÀNH"; $("cardContent").innerHTML = `<div class="result"><div class="mark">${mode === "quiz" ? "🏁" : "✨"}</div><h2>Ôn tập xong!</h2><p>${mode === "quiz" ? `Bạn trả lời đúng ${score}/${deck.length} câu.` : `Bạn đã ôn ${deck.length} thẻ.`} Tiến độ đã được lưu.</p></div>`; $("sessionActions").replaceChildren(); const again = document.createElement("button"); again.className = "primary"; again.textContent = "Ôn lại bộ này"; again.onclick = start; $("sessionActions").append(again); }
function start() { stopSpeech(); deck = [...selected].flatMap(i => topics[i].questions.map(([q, a]) => ({ q, a, topic: topics[i].name }))).sort(() => Math.random() - .5); if (!deck.length) return; index = 0; score = 0; answered = false; $("session").hidden = false; $("session").scrollIntoView({ behavior: "smooth", block: "start" }); renderCard(); }
$("start").onclick = start;
$("toggleAllQuestions").onclick = event => {
  hideAllQuestions = !hideAllQuestions;
  event.currentTarget.textContent = hideAllQuestions ? "Hiện tất cả câu hỏi" : "Ẩn tất cả câu hỏi";
  event.currentTarget.setAttribute("aria-pressed", String(hideAllQuestions));
  const question = $("cardContent").querySelector(".question");
  const toggle = $("toggleQuestion");
  if (question) question.classList.toggle("question-hidden", hideAllQuestions);
  if (toggle) { toggle.textContent = hideAllQuestions ? "Hiện câu hỏi" : "Ẩn câu hỏi"; toggle.setAttribute("aria-pressed", String(hideAllQuestions)); }
};
$("exit").onclick = () => { stopSpeech(); $("session").hidden = true; document.querySelector(".picker").scrollIntoView({ behavior: "smooth" }); };
renderTopics();
