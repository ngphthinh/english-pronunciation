const TOPICS = [
  { id:1, topic:"Holiday Resort", problem:"the resort is not getting enough bookings during the off-season", suggestionA:"offer discounts for early bookings", negativeReason:"large discounts may reduce profit without bringing enough new guests", suggestionB:"create packages that include meals or spa services", positiveReason:"extra services can attract guests while keeping the room price stable", conclusion:"work with the marketing team to promote the new packages" },
  { id:2, topic:"Restaurant", problem:"the restaurant has too many empty tables on weekday evenings", suggestionA:"print discount coupons for every customer", negativeReason:"coupons may reduce the money we earn from each meal", suggestionB:"offer a special set menu for small groups", positiveReason:"a set menu is good value and can encourage people to come together", conclusion:"design a weekday set menu and advertise it online" },
  { id:3, topic:"Hotel", problem:"many guests complain that check-in takes too long", suggestionA:"ask every guest to fill in a longer form before arrival", negativeReason:"a long form may frustrate guests and still take time to check", suggestionB:"let guests check in online before they arrive", positiveReason:"online check-in can save time for both guests and reception staff", conclusion:"set up an online check-in system and train the reception team" },
  { id:4, topic:"University", problem:"students do not have enough quiet places to study", suggestionA:"keep the library open all night", negativeReason:"the university may not have enough staff to keep it safe overnight", suggestionB:"turn an unused classroom into a quiet study room", positiveReason:"it can offer more study space without needing a new building", conclusion:"ask the facilities team to prepare a quiet study room" },
  { id:5, topic:"Shopping Mall", problem:"the mall has fewer visitors during the week", suggestionA:"spend more money on large roadside billboards", negativeReason:"billboards are expensive and may not reach local customers", suggestionB:"organize small events and workshops for families", positiveReason:"events give families a reason to visit on ordinary weekdays", conclusion:"plan a monthly family event and promote it on social media" },
  { id:6, topic:"Travel Agency", problem:"customers are choosing other agencies for their holidays", suggestionA:"lower the price of every tour", negativeReason:"very low prices may make customers doubt the quality of our tours", suggestionB:"offer flexible trips that customers can customize", positiveReason:"travelers can choose what suits their interests and budget", conclusion:"create customizable tour plans and share them with customers" },
  { id:7, topic:"Company", problem:"staff often miss important updates from other teams", suggestionA:"send more emails to all employees", negativeReason:"too many emails can be difficult to follow and easy to ignore", suggestionB:"hold a short weekly team update meeting", positiveReason:"a regular meeting lets staff ask questions and share news clearly", conclusion:"start a short weekly meeting with one representative from each team" },
  { id:8, topic:"Gym", problem:"few members attend exercise classes in the evening", suggestionA:"make all evening classes longer", negativeReason:"members may not have enough time after work", suggestionB:"add shorter classes at different times", positiveReason:"members can choose a time that fits their daily schedule", conclusion:"survey members and add two shorter evening classes" },
  { id:9, topic:"School", problem:"students are throwing away too much food at lunch", suggestionA:"stop serving popular meals", negativeReason:"students may bring unhealthy snacks instead", suggestionB:"let students choose smaller or larger portions", positiveReason:"students can take only the amount they expect to eat", conclusion:"offer two portion sizes in the school canteen" },
  { id:10, topic:"Hospital", problem:"patients have to wait too long for routine appointments", suggestionA:"ask doctors to see each patient more quickly", negativeReason:"rushing appointments could affect the quality of care", suggestionB:"allow patients to book routine visits online", positiveReason:"online booking can organize appointments and reduce reception queues", conclusion:"introduce online booking for routine appointments" },
  { id:11, topic:"Coffee Shop", problem:"the coffee shop has very few customers in the afternoon", suggestionA:"play louder music to attract people passing by", negativeReason:"loud music may disturb people who want to study or work", suggestionB:"offer a quiet afternoon study deal with a drink and a snack", positiveReason:"students and remote workers may stay longer and visit regularly", conclusion:"try an afternoon study deal for one month" },
  { id:12, topic:"Tourist Destination", problem:"visitors leave litter along the walking trail", suggestionA:"close the trail to visitors", negativeReason:"closing it would stop people from enjoying the area", suggestionB:"place clear signs and more recycling bins along the trail", positiveReason:"visitors can find bins easily and understand how to protect the area", conclusion:"install bins and signs at the busiest points on the trail" },
  { id:13, topic:"Online Store", problem:"many shoppers leave before completing their orders", suggestionA:"add more steps to the checkout process", negativeReason:"a longer checkout may make even more shoppers give up", suggestionB:"offer a simple guest checkout with fewer steps", positiveReason:"customers can buy quickly without creating an account", conclusion:"simplify checkout and test it with a group of customers" },
  { id:14, topic:"Cinema", problem:"fewer people are buying tickets for weekday shows", suggestionA:"show fewer films during the week", negativeReason:"customers would have fewer choices and might stop coming", suggestionB:"offer a lower-priced ticket for early weekday shows", positiveReason:"a lower price may attract students and people with flexible schedules", conclusion:"run a weekday ticket offer and review the results next month" },
  { id:15, topic:"Public Park", problem:"the park has become unsafe after dark because some lights do not work", suggestionA:"close the whole park every evening", negativeReason:"many residents use the park to walk home or exercise", suggestionB:"repair the lights and add regular evening patrols", positiveReason:"better lighting and patrols can make visitors feel safer", conclusion:"repair the lights first and arrange regular evening patrols" }
];

const FIXED = [
  {speaker:"A", name:"Opening", fixed:"Hello, thank you for coming. Today we are going to discuss about ", field:"topic", suffix:"."},
  {speaker:"A", name:"Problem", fixed:"The problem is that ", field:"problem", suffix:"."},
  {speaker:"A", name:"Suggestion", fixed:"We could ", field:"suggestionA", suffix:"."},
  {speaker:"B", name:"Negative response", fixed:"I think that won't work because ", field:"negativeReason", suffix:"."},
  {speaker:"B", name:"Suggestion", fixed:"Why don't we ", field:"suggestionB", suffix:"."},
  {speaker:"A", name:"Positive response", fixed:"That's a good idea. I guess ", field:"positiveReason", suffix:"."},
  {speaker:"B", name:"Conclusion", fixed:"So we have agreed on this. Now I will ", field:"conclusion", suffix:"."},
  {speaker:"B", name:"Ending", fixed:"That's all.", field:null, suffix:""}
];
const TURNS = FIXED.reduce((turns,line)=>{
  const current=turns[turns.length-1];
  if(current&&current.speaker===line.speaker)current.lines.push(line);
  else turns.push({speaker:line.speaker,lines:[line]});
  return turns;
},[]);
const STORAGE_KEY = "meeting-discussion-progress-v1";
const readStore = () => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch (_) { return {}; } };
let progress = readStore();
progress.topics ||= {}; progress.favorites ||= []; progress.sessions ||= 0;
let view = "home", activeId = null, selectedRole = "A", sampleVisible = false, activeCueKeys = [], conversationToken = 0, conversationTimer = null, isPlayingConversation = false;
let recorder = null, mediaStream = null, audioUrl = null, recognition = null, chunks = [], speechResolve = null, conversationResolve = null, continueResolve = null, isWaitingForUser = false;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const topicById = id => TOPICS.find(t => t.id === id);
function save() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (_) {} }
function topicStats(id) { progress.topics[id] ||= {count:0,roles:[],lastDate:null,completed:false}; progress.topics[id].roles ||= []; return progress.topics[id]; }
function updateStats() {
  const done = Object.values(progress.topics).filter(x => x.completed).length;
  const percent = Math.round(done / TOPICS.length * 100);
  $("totalStat").textContent = TOPICS.length; $("completedStat").textContent = done;
  $("sessionsStat").textContent = progress.sessions; $("percentStat").textContent = percent + "%"; $("progressFill").style.width = percent + "%";
}
function setView(next) {
  view = next; document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.view === view));
  const titles = {home:"Meeting Discussion",topics:"All Topics",progress:"My Progress",favorites:"Favorites"};
  $("pageTitle").textContent = titles[view]; $("welcome").hidden = view !== "home";
  $("stats").hidden = false;
  $("listPanel").hidden = view === "progress"; $("progressPanel").hidden = view !== "progress";
  $("practicePanel").hidden = !activeId || view === "progress";
  $("workspace").classList.toggle("has-practice",!!activeId && view !== "progress");
  $("listTitle").textContent = view === "favorites" ? "Your favorite topics" : view === "topics" ? "All speaking topics" : "Choose a topic";
  if (view === "favorites") $("filterSelect").value = "favorites";
  else if (["home","topics"].includes(view) && $("filterSelect").value === "favorites") $("filterSelect").value = "all";
  renderTopics(); renderProgress();
}
function renderTopics() {
  const query = $("searchInput").value.trim().toLowerCase(), filter = $("filterSelect").value;
  let items = TOPICS.filter(t => (t.topic+" "+t.problem).toLowerCase().includes(query));
  if (view === "favorites" || filter === "favorites") items = items.filter(t => progress.favorites.includes(t.id));
  if (filter === "completed") items = items.filter(t => topicStats(t.id).completed);
  if (filter === "not-completed") items = items.filter(t => !topicStats(t.id).completed);
  $("topicCount").textContent = `${items.length} topic${items.length===1?"":"s"}`;
  const grid = $("topicGrid"); grid.replaceChildren();
  if (!items.length) { grid.innerHTML = '<div class="empty-state">No topics found. Try another search or filter.</div>'; return; }
  items.forEach(t => {
    const done = topicStats(t.id).completed, fav = progress.favorites.includes(t.id), card = document.createElement("article"); card.className="topic-card";
    card.innerHTML = `<div class="card-top"><h3>${esc(t.topic)}</h3><button class="favorite-button ${fav?"is-favorite":""}" aria-label="${fav?"Remove from":"Add to"} favorites" title="Favorite">${fav?"★":"☆"}</button></div><p>${esc(t.problem.charAt(0).toUpperCase()+t.problem.slice(1))}.</p><div class="card-bottom"><span class="status-pill ${done?"done":""}">${done?"✓ Practiced":"Not practiced"}</span><button class="start-button">Start Speaking</button></div>`;
    card.querySelector(".favorite-button").onclick=()=>toggleFavorite(t.id);
    card.querySelector(".start-button").onclick=()=>startTopic(t.id);
    grid.append(card);
  });
}
function toggleFavorite(id) { progress.favorites = progress.favorites.includes(id) ? progress.favorites.filter(x=>x!==id) : [...progress.favorites,id]; save(); renderTopics(); }
function renderProgress() {
  if (view !== "progress") return;
  const panel=$("progressPanel"), done=TOPICS.filter(t=>topicStats(t.id).completed);
  panel.innerHTML=`<div class="session-summary">You have practiced <b>${done.length} of ${TOPICS.length}</b> topics in <b>${progress.sessions}</b> speaking sessions.</div>`+
    (done.length ? done.map(t=>{const s=topicStats(t.id);return `<div class="progress-row"><span>${esc(t.topic)}<br><small>${s.count} session${s.count===1?"":"s"}</small></span><span>${s.roles.length?"Student "+s.roles.join(" & Student "):"—"}<br><small>${s.lastDate||""}</small></span></div>`}).join("") : '<div class="empty-state">Your completed topics will appear here.</div>');
}
function startTopic(id, random=false) {
  stopRecording(false); stopConversation(); activeId=id; selectedRole="A"; sampleVisible=false; activeCueKeys=[];
  $("practicePanel").hidden=false; $("workspace").classList.add("has-practice"); renderPractice();
  if(random) startConversation();
}
function answerText(topic, step) {
  if (!step.field) return step.fixed;
  const value = step.field === "topic" ? topic.topic.toLowerCase() : topic[step.field];
  return `<span class="fixed-part">${esc(step.fixed)}</span><span class="variable-part">${esc(value)}</span><span class="fixed-part">${esc(step.suffix)}</span>`;
}
function plainAnswer(topic, step) {
  if (!step.field) return step.fixed;
  const value = step.field === "topic" ? topic.topic.toLowerCase() : topic[step.field];
  return step.fixed + value + step.suffix;
}
function stopConversation() {
  conversationToken++; isPlayingConversation=false;
  if(conversationTimer){clearTimeout(conversationTimer);conversationTimer=null}
  if(conversationResolve){conversationResolve(false);conversationResolve=null}
  if(continueResolve){continueResolve(false);continueResolve=null}
  isWaitingForUser=false;
  if(speechResolve){speechResolve(false);speechResolve=null}
  if(window.speechSynthesis)window.speechSynthesis.cancel();
}
function waitForSpeaker(ms, token) {
  return new Promise(resolve=>{conversationResolve=resolve;conversationTimer=setTimeout(()=>{conversationTimer=null;conversationResolve=null;resolve(token===conversationToken)},ms)});
}
function speakLine(text, token) {
  return new Promise(resolve=>{
    if(token!==conversationToken)return resolve(false);
    if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){$("recognitionText").textContent="Speech playback is not available in this browser. Use the visible prompts to continue the conversation.";return resolve(false)}
    const utterance=new SpeechSynthesisUtterance(text); utterance.lang="en-US";
    const available=window.speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));
    if(available.length)utterance.voice=available.find(v=>/en-US|en-GB/i.test(v.lang))||available[0];
    speechResolve=resolve;
    const done=()=>{if(speechResolve===resolve)speechResolve=null;resolve(token===conversationToken)};
    utterance.onend=done;utterance.onerror=done;
    window.speechSynthesis.speak(utterance);
  });
}
function promptCue(field) {
  const map={topic:"Discussion topic",ending:"Student B - closing",problem:"Problem",suggestionA:"Student A's suggestion",negativeReason:"Student B's reason",suggestionB:"Student B's suggestion",positiveReason:"Student A's reason",conclusion:"Agreed action"};
  return map[field]||"Ending";
}
function renderPractice() {
  if (!activeId) return;
  const topic=topicById(activeId), st=topicStats(activeId), panel=$("practicePanel");
  const sharedPromptFields=[
    ["topic","Discussion topic",topic.topic],
    ["problem","Problem",topic.problem]
  ];
  const rolePromptFields=selectedRole==="A"
    ? [["suggestionA","Student A - first suggestion",topic.suggestionA],["positiveReason","Student A - reason to agree",topic.positiveReason]]
    : [["negativeReason","Student B - why the first idea may not work",topic.negativeReason],["suggestionB","Student B - alternative suggestion",topic.suggestionB],["conclusion","Student B - agreed action",topic.conclusion],["ending","Student B - closing","That's all"]];
  const promptFields=[...sharedPromptFields,...rolePromptFields];
  const promptCards=promptFields.map(([key,label,value])=>`<article class="prompt-card ${activeCueKeys.includes(key)?"cue-active":""}" data-cue="${key}"><span>${label}</span><p>${esc(value.charAt(0).toUpperCase()+value.slice(1))}${key==="topic"?"":"."}</p></article>`).join("");
  const roleOptions=["A","B"].map(r=>`<button class="chip ${selectedRole===r?"selected":""}" data-role="${r}" ${isPlayingConversation?"disabled":""}>Student ${r}${st.roles.includes(r)?" practiced":""}</button>`).join("");
  const ownLines=selectedRole==="A"
    ? [plainAnswer(topic,FIXED[0]),plainAnswer(topic,FIXED[1]),plainAnswer(topic,FIXED[2]),plainAnswer(topic,FIXED[5])]
    : [plainAnswer(topic,FIXED[3]),plainAnswer(topic,FIXED[4]),plainAnswer(topic,FIXED[6]),plainAnswer(topic,FIXED[7])];
  const ownSamples=ownLines.map(line=>`<p>${esc(line)}</p>`).join("");
  panel.innerHTML=`<div class="practice-head"><div><p class="eyebrow">MEETING DISCUSSION</p><h2>${esc(topic.topic)}</h2></div><button class="icon-button" id="closePractice" aria-label="Close practice">Close</button></div><div class="scenario"><strong>ROLE PRACTICE</strong><p>You are Student ${selectedRole}. Only your role's prompt cues are shown; the website reads Student ${selectedRole==="A"?"B":"A"}.</p></div><div class="practice-controls"><div class="control-row"><span class="control-label">YOUR ROLE</span>${roleOptions}</div></div><div class="prompt-heading"><div><p class="eyebrow">YOUR SPEAKING PROMPT</p><h3>Shared topic and Student ${selectedRole} cues</h3></div><span>Other role's cues are hidden</span></div><div class="prompt-grid">${promptCards}</div><div class="sample-bar"><strong>Your sample lines - Student ${selectedRole}</strong><button class="text-button" id="toggleSample" ${isPlayingConversation?"disabled":""}>${sampleVisible?"Hide Sample":"Show Sample"}</button></div><div class="sample-script" ${sampleVisible?"":"hidden"}>${ownSamples}</div><div class="conversation-controls"><button class="primary-button" id="startConversation" ${isPlayingConversation?"disabled":""}>${isPlayingConversation?"Conversation in progress...":"Start Conversation"}</button><button class="record-button" id="continueConversation" ${isWaitingForUser?"":"disabled"}>Continue</button><button class="record-button" id="stopConversation" ${isPlayingConversation?"":"disabled"}>Stop Conversation</button></div><div class="recognition-text" id="recognitionText">Choose a role, then start the conversation. The website speaks the other role's lines.</div><div class="audio-tools"><button class="record-button" id="recordButton">Record Your Voice</button><button class="record-button" id="stopRecord" disabled>Stop Recording</button><button class="record-button" id="playRecording" ${audioUrl?"":"disabled"}>Play Recording</button></div>`;
  panel.querySelector("#closePractice").onclick=()=>{activeId=null;stopConversation();stopRecording(false);$("practicePanel").hidden=true;$("workspace").classList.remove("has-practice");renderTopics()};
  panel.querySelectorAll("[data-role]").forEach(b=>b.onclick=()=>{stopConversation();selectedRole=b.dataset.role;const roles=topicStats(activeId).roles;if(!roles.includes(selectedRole)){roles.push(selectedRole);save()}activeCueKeys=[];renderPractice()});
  panel.querySelector("#toggleSample").onclick=()=>{sampleVisible=!sampleVisible;renderPractice()};
  panel.querySelector("#startConversation").onclick=startConversation;
  panel.querySelector("#continueConversation").onclick=()=>{if(!continueResolve)return;panel.querySelector("#continueConversation").disabled=true;const resume=continueResolve;continueResolve=null;isWaitingForUser=false;resume(true)};
  panel.querySelector("#stopConversation").onclick=()=>{stopConversation();renderPractice();$("recognitionText").textContent="Conversation stopped."};
  panel.querySelector("#recordButton").onclick=startRecording;
  panel.querySelector("#stopRecord").onclick=()=>stopRecording(true);
  panel.querySelector("#playRecording").onclick=()=>{if(audioUrl)new Audio(audioUrl).play()};
}
async function startConversation() {
  if(!activeId)return;
  stopConversation();isPlayingConversation=true;
  const token=conversationToken,topic=topicById(activeId),st=topicStats(activeId);
  st.count++;st.lastDate=new Date().toLocaleDateString();st.roles=[...new Set([...st.roles,selectedRole])];progress.sessions++;progress.lastTopic=activeId;save();updateStats();renderPractice();
  const status=$("recognitionText");
  for(const turn of TURNS){
    if(token!==conversationToken)return;
    if(turn.speaker===selectedRole){
      activeCueKeys=turn.lines.map(line=>line.field||"ending");
      document.querySelectorAll(".prompt-card").forEach(card=>card.classList.toggle("cue-active",activeCueKeys.includes(card.dataset.cue)));
      status.textContent=`Your turn - Student ${selectedRole}. Say your full turn, then press Continue.`;
      isWaitingForUser=true;$("continueConversation").disabled=false;
      const keepGoing=await new Promise(resolve=>{continueResolve=resolve});
      isWaitingForUser=false;$("continueConversation").disabled=true;
      if(!keepGoing||token!==conversationToken)return;
    } else {
      activeCueKeys=[];document.querySelectorAll(".prompt-card").forEach(card=>card.classList.remove("cue-active"));
      $("continueConversation").disabled=true;
      status.textContent=`Website speaking - Student ${turn.speaker}.`;
      const turnText=turn.lines.map(line=>plainAnswer(topic,line)).join(" ");
      const keepGoing=await speakLine(turnText,token);if(token!==conversationToken)return;
      if(keepGoing){const pause=await waitForSpeaker(500,token);if(!pause)return}
    }
  }
  isPlayingConversation=false;activeCueKeys=[];
  const record=topicStats(activeId);record.completed=true;record.lastDate=new Date().toLocaleDateString();save();updateStats();renderProgress();renderPractice();
  $("recognitionText").textContent="Conversation complete. Your practice has been saved.";
}
async function startRecording() {
  const status=$("recognitionText");
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){status.textContent="Audio recording is not supported in this browser. Try a recent browser on HTTPS or localhost.";return}
  try {
    mediaStream=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];const activeRecorder=new MediaRecorder(mediaStream);recorder=activeRecorder;
    activeRecorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
    activeRecorder.onstop=()=>{const blob=new Blob(chunks,{type:activeRecorder.mimeType||"audio/webm"});if(audioUrl)URL.revokeObjectURL(audioUrl);audioUrl=URL.createObjectURL(blob);if($("playRecording"))$("playRecording").disabled=false};
    activeRecorder.start();$("recordButton").disabled=true;$("recordButton").classList.add("recording");$("stopRecord").disabled=false;status.textContent="Recording… speak in English, then stop the recording.";
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(SR){recognition=new SR();recognition.lang="en-US";recognition.continuous=true;recognition.interimResults=true;recognition.onresult=e=>{let out="";for(let i=0;i<e.results.length;i++)out+=e.results[i][0].transcript+(e.results[i].isFinal?" ":" …");status.textContent="Heard: "+out};recognition.onerror=()=>{};try{recognition.start()}catch(_){}}
  } catch (_) { status.textContent="Microphone access is unavailable. Allow microphone access and use HTTPS or localhost."; }
}
function stopRecording(update=true) {
  if(recognition){try{recognition.stop()}catch(_){}recognition=null}
  if(recorder&&recorder.state!=="inactive"){recorder.stop();if(update&&$("recordButton")){$("recordButton").disabled=false;$("recordButton").classList.remove("recording");$("stopRecord").disabled=true}}
  if(mediaStream){mediaStream.getTracks().forEach(t=>t.stop());mediaStream=null}
  recorder=null;
}
function randomTopic() { const choices=TOPICS.filter(t=>TOPICS.length===1||t.id!==progress.lastTopic);const pick=choices[Math.floor(Math.random()*choices.length)];setView("topics");startTopic(pick.id,true); }
document.querySelectorAll(".nav-item").forEach(b=>b.onclick=()=>setView(b.dataset.view));
$("searchInput").addEventListener("input",renderTopics);$("filterSelect").addEventListener("change",renderTopics);$("randomTopic").onclick=randomTopic;
$("totalStat").textContent=TOPICS.length;updateStats();renderTopics();
