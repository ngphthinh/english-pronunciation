const EXCHANGE_TOPICS = [
  {
    id: 1, name: "Ho Chi Minh City Central Post Office", source: "image2.png",
    fields: [
      {key:"opening",label:"Opening times",a:"7.00 a.m. to ______ a.m. and 1 p.m. to 4.30 p.m.",b:"7.00 a.m. to 11.30 a.m. and 1 p.m. to 4.30 p.m.",question:"Do you know the closing time in the morning?",answer:"Sure, let me check. It closes at 11.30 a.m."},
      {key:"days",label:"Opening days",a:"______, but closed on public holidays.",b:"Open every day, but closed on public holidays.",question:"Which days is it open?",answer:"It is open every day, but closed on public holidays."},
      {key:"fee",label:"Entrance fee",a:"________________.",b:"Free.",question:"How much is the entrance fee?",answer:"The entrance fee is free."},
      {key:"activities",label:"Activities",a:"Tourists can ________________.",b:"Tourists can visit the post office and buy souvenirs.",question:"What can tourists do there?",answer:"Tourists can visit the post office and buy souvenirs."},
      {key:"attractions",label:"Special attractions or landmarks",a:"The famous __________ and the beautifully painted maps on the walls.",b:"The famous portrait of President Ho Chi Minh and the beautifully painted maps on the walls.",question:"What are the special attractions or landmarks?",answer:"The famous portrait of President Ho Chi Minh and the beautifully painted maps on the walls."},
      {key:"transport",label:"Public transport",a:"Bus 20 from ________________________________.",b:"Bus 20 from Industrial University of Ho Chi Minh City.",question:"Where does Bus 20 start?",answer:"Bus 20 starts from Industrial University of Ho Chi Minh City."}
    ]
  },
  {
    id: 2, name: "The Valley of Love", source: "image.png",
    fields: [
      {key:"opening",label:"Opening times",a:"7.30 a.m. to ______ p.m.",b:"7.30 a.m. to 5.30 p.m.",question:"What time does it close?",answer:"It closes at 5.30 p.m."},
      {key:"ticket",label:"Ticket price",a:"Adults: ______ VND; Children: 125,000 VND.",b:"Adults: 250,000 VND; Children: 125,000 VND.",question:"How much are the tickets for adults and children?",answer:"Adult tickets cost 250,000 VND. Children's tickets cost 125,000 VND."},
      {key:"discount",label:"Group discounts or packages",a:"A ______ discount for groups of 10 or more.",b:"A 10% discount for groups of 10 or more.",question:"Is there a discount for groups?",answer:"Yes. There is a 10% discount for groups of 10 or more."},
      {key:"activities",label:"Activities",a:"Tourists can ________________________________.",b:"Tourists can go sightseeing and ride duck boats.",question:"What activities can tourists do there?",answer:"Tourists can go sightseeing and ride duck boats."},
      {key:"cafes",label:"Cafes or restaurants",a:"____________________________________________.",b:"A cafe with a panoramic view near the entrance and a restaurant serving local dishes by the lake.",question:"Are there any cafes or restaurants?",answer:"There is a cafe with a panoramic view near the entrance and a restaurant serving local dishes by the lake."},
      {key:"transport",label:"Public transport",a:"There are taxis from ________________________.",b:"There are taxis from the center of Da Lat City.",question:"Where can tourists take a taxi from?",answer:"There are taxis from the center of Da Lat City."}
    ]
  },
  {
    id: 3, name: "M\u00faa Caves", source: "image1.png",
    fields: [
      {key:"opening",label:"Opening times",a:"From __________________ to ________________.",b:"From 6 a.m. to 5.00 p.m.",question:"What are the opening times?",answer:"It is open from 6 a.m. to 5.00 p.m."},
      {key:"days",label:"Opening days",a:"____________________________________________.",b:"Open from Monday to Sunday.",question:"Which days is it open?",answer:"It is open from Monday to Sunday."},
      {key:"ticket",label:"Ticket price",a:"Adults: ______ VND; Children: ____________________________.",b:"Adults: 100,000 VND; Children: free for children under 1 meter, and 50,000 VND for those above 1 meter.",question:"How much are the tickets for adults and children?",answer:"Adult tickets cost 100,000 VND. Children under 1 meter enter free, and children over 1 meter pay 50,000 VND."},
      {key:"bestTime",label:"Best time to visit",a:"____________________________________________.",b:"Early morning or late afternoon.",question:"When is the best time to visit?",answer:"The best time to visit is early morning or late afternoon."},
      {key:"activities",label:"Activities",a:"Tourists can ________________________________.",b:"Tourists can hike up to the peak of Ngoa Long Mountain and take stunning photos at the lotus pond.",question:"What can tourists do there?",answer:"Tourists can hike up to the peak of Ngoa Long Mountain and take stunning photos at the lotus pond."},
      {key:"transport",label:"Transport",a:"Tourists can take a ______________ from ______ (about ______ hours).",b:"Tourists can take a bus or private car from Hanoi (about 2 hours).",question:"How can tourists travel there from Hanoi, and how long does it take?",answer:"Tourists can take a bus or a private car from Hanoi. The journey takes about 2 hours."}
    ]
  },
  {
    id: 4, name: "Orchid Hill Botanical Garden", source: "Practice example",
    fields: [
      {key:"opening",label:"Opening times",a:"8:00 a.m. to __________________.",b:"8:00 a.m. to 6:00 p.m.",question:"What time does the garden close?",answer:"It closes at 6:00 p.m."},
      {key:"days",label:"Opening days",a:"____________________________________________.",b:"Open every day except Monday.",question:"Which days is the garden open?",answer:"It is open every day except Monday."},
      {key:"fee",label:"Entrance fee",a:"Adults: ______ VND; children: ______ VND.",b:"Adults: 40,000 VND; children: 20,000 VND.",question:"How much is the entrance fee for adults and children?",answer:"It is 40,000 VND for adults and 20,000 VND for children."},
      {key:"activities",label:"Activities",a:"Visitors can ________________________________.",b:"Visitors can join a guided garden tour and learn how to care for orchids.",question:"What can visitors do in the garden?",answer:"Visitors can join a guided garden tour and learn how to care for orchids."},
      {key:"attractions",label:"Special attractions",a:"The glasshouse has __________________________.",b:"The glasshouse has more than 200 kinds of orchids.",question:"What can visitors see in the glasshouse?",answer:"They can see more than 200 kinds of orchids."},
      {key:"transport",label:"Public transport",a:"Take Bus 8 from ____________________________.",b:"Take Bus 8 from the central library.",question:"Which bus should visitors take, and where does it start?",answer:"Take Bus 8 from the central library."}
    ]
  },
  {
    id: 5, name: "Blue Coast Aquarium", source: "Practice example",
    fields: [
      {key:"opening",label:"Opening times",a:"9:00 a.m. to ______________________________.",b:"9:00 a.m. to 7:00 p.m.",question:"What time does the aquarium close?",answer:"It closes at 7:00 p.m."},
      {key:"ticket",label:"Ticket price",a:"Adults: ______ VND; children under 12: ______ VND.",b:"Adults: 90,000 VND; children under 12: 50,000 VND.",question:"How much are the tickets for adults and children under 12?",answer:"Adult tickets cost 90,000 VND. Tickets for children under 12 cost 50,000 VND."},
      {key:"show",label:"Feeding show",a:"The penguin feeding show starts at __________.",b:"The penguin feeding show starts at 3:00 p.m.",question:"What time does the penguin feeding show start?",answer:"It starts at 3:00 p.m."},
      {key:"activities",label:"Activities",a:"Visitors can ________________________________.",b:"Visitors can watch the sea-life show and touch starfish in the pool.",question:"What activities are available for visitors?",answer:"Visitors can watch the sea-life show and touch starfish in the pool."},
      {key:"transport",label:"Public transport",a:"Take Bus 15 from ___________________________.",b:"Take Bus 15 from Riverside Station.",question:"Which bus can visitors take, and where from?",answer:"They can take Bus 15 from Riverside Station."}
    ]
  },
  {
    id: 6, name: "Lantern Night Market", source: "Practice example",
    fields: [
      {key:"opening",label:"Opening times",a:"The market opens at ______ and closes at ______.",b:"The market opens at 5:00 p.m. and closes at 10:00 p.m.",question:"What time does the market open and close?",answer:"It opens at 5:00 p.m. and closes at 10:00 p.m."},
      {key:"days",label:"Opening days",a:"Open on _________________________________ .",b:"Open on Friday, Saturday, and Sunday evenings.",question:"Which days is the market open?",answer:"It is open on Friday, Saturday, and Sunday evenings."},
      {key:"fee",label:"Entrance fee",a:"____________________________________________.",b:"There is no entrance fee.",question:"Do visitors have to pay an entrance fee?",answer:"No, there is no entrance fee."},
      {key:"food",label:"Food and shopping",a:"Visitors can try ____________________________.",b:"Visitors can try grilled corn and buy handmade lanterns.",question:"What food and souvenirs can visitors find?",answer:"They can try grilled corn and buy handmade lanterns."},
      {key:"payment",label:"Payment",a:"Most stalls accept __________________________.",b:"Most stalls accept cash and mobile payments.",question:"How can visitors pay at the stalls?",answer:"Most stalls accept cash and mobile payments."},
      {key:"transport",label:"Public transport",a:"Take Bus 4 and get off at _________________.",b:"Take Bus 4 and get off at the Riverside stop.",question:"Which bus should visitors take, and where should they get off?",answer:"Take Bus 4 and get off at the Riverside stop."}
    ]
  },
  {
    id: 7, name: "Old Town Craft Village", source: "Practice example",
    fields: [
      {key:"opening",label:"Opening times",a:"10:00 a.m. to ____________________________.",b:"10:00 a.m. to 6:00 p.m.",question:"What time does the village close?",answer:"It closes at 6:00 p.m."},
      {key:"ticket",label:"Entrance fee",a:"Adults: ______ VND; children: free.",b:"Adults: 30,000 VND; children enter free.",question:"Is there an entrance fee for adults and children?",answer:"Adults pay 30,000 VND. Children enter free."},
      {key:"workshop",label:"Workshops",a:"Visitors can learn to make __________________.",b:"Visitors can learn to make pottery and paper lanterns.",question:"What can visitors learn to make?",answer:"They can learn to make pottery and paper lanterns."},
      {key:"souvenirs",label:"Souvenirs",a:"Local crafts include ________________________.",b:"Local crafts include woven bags and handmade ceramics.",question:"What local crafts can visitors buy?",answer:"They can buy woven bags and handmade ceramics."},
      {key:"food",label:"Food",a:"The village cafe serves ____________________.",b:"The village cafe serves rice cakes and fresh tea.",question:"What does the village cafe serve?",answer:"It serves rice cakes and fresh tea."},
      {key:"transport",label:"Public transport",a:"Take Bus 9 from ____________________________.",b:"Take Bus 9 from the city bus station.",question:"Where can visitors catch Bus 9?",answer:"They can catch Bus 9 at the city bus station."}
    ]
  },
  {
    id: 8, name: "Pine Mountain Cable Car", source: "Practice example",
    fields: [
      {key:"opening",label:"Opening times",a:"8:30 a.m. to ____________________________.",b:"8:30 a.m. to 5:00 p.m.",question:"What time is the last cable car?",answer:"The last cable car is at 5:00 p.m."},
      {key:"ticket",label:"Return ticket price",a:"Adults: ______ VND; children: ______ VND.",b:"Adults: 180,000 VND; children: 100,000 VND.",question:"How much is a return ticket for adults and children?",answer:"A return ticket costs 180,000 VND for adults and 100,000 VND for children."},
      {key:"discount",label:"Group discount",a:"Groups of 8 or more get a ______ discount.",b:"Groups of 8 or more get a 15% discount.",question:"Is there a discount for groups?",answer:"Yes. Groups of 8 or more get a 15% discount."},
      {key:"view",label:"View from the top",a:"Visitors can see __________________________.",b:"Visitors can see the lake and the pine forest from the top.",question:"What can visitors see from the top?",answer:"They can see the lake and the pine forest."},
      {key:"activities",label:"Activities",a:"At the top, visitors can __________________.",b:"At the top, visitors can walk along a short nature trail and take photos.",question:"What can visitors do at the top?",answer:"They can walk along a short nature trail and take photos."},
      {key:"transport",label:"Transport",a:"A shuttle bus leaves from ________________.",b:"A shuttle bus leaves from the mountain visitor center.",question:"Where does the shuttle bus leave from?",answer:"It leaves from the mountain visitor center."}
    ]
  }
];
const EXCHANGE_KEY="exchange-information-progress-v2";
const getExchangeProgress=()=>{try{return JSON.parse(localStorage.getItem(EXCHANGE_KEY)||"{}")}catch(_){return {}}};
let exchangeProgress=getExchangeProgress();exchangeProgress.done||=[];exchangeProgress.sessions||=0;
let selectedTopicId=null,selectedRole="A",sampleVisible=false,exchangePhase="idle",exchangeIndex=0,exchangeToken=0,isExchangeRunning=false,exchangePrompt="",exchangeStatus="Choose a role, then start the conversation.",exchangeSpeechResolve=null;
let exchangeRecorder=null,exchangeStream=null,exchangeChunks=[],exchangeAudioUrl=null,exchangeRecognition=null;
const ex$=id=>document.getElementById(id);
const exEsc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const selectedTopic=()=>EXCHANGE_TOPICS.find(t=>t.id===selectedTopicId);
function saveExchangeProgress(){try{localStorage.setItem(EXCHANGE_KEY,JSON.stringify(exchangeProgress))}catch(_){}}
function renderExchangeStats(){ex$("topicTotal").textContent=EXCHANGE_TOPICS.length;ex$("topicDone").textContent=exchangeProgress.done.length;ex$("sessionTotal").textContent=exchangeProgress.sessions}
function renderExchangeTopics(){
  const query=ex$("topicSearch").value.trim().toLowerCase(),list=ex$("exchangeTopicList");list.replaceChildren();
  const filtered=EXCHANGE_TOPICS.filter(t=>t.name.toLowerCase().includes(query));
  if(!filtered.length){list.innerHTML='<p class="no-topics">No matching topics.</p>';return}
  filtered.forEach(t=>{const b=document.createElement("button");b.className="exchange-topic-button"+(selectedTopicId===t.id?" selected":"");b.innerHTML=`<span>${exEsc(t.name)}<small class="source-name">${exEsc(t.source)}</small></span>${exchangeProgress.done.includes(t.id)?'<span class="topic-check">Practiced</span>':""}`;b.onclick=()=>selectExchangeTopic(t.id);list.append(b)})
}
function selectExchangeTopic(id){stopExchangeConversation();selectedTopicId=id;selectedRole="A";sampleVisible=false;exchangePhase="idle";exchangeIndex=0;exchangePrompt="";exchangeStatus="Choose a role, then start the conversation.";renderExchangeTopics();renderExchangePractice()}
function renderExchangePractice(){
  const panel=ex$("exchangePractice");if(!selectedTopicId){panel.className="exchange-practice empty-practice";panel.innerHTML='<div class="empty-practice-mark">E</div><h2>Choose a speaking topic</h2><p>Select a scenario, choose Student A or B, and practice the full information exchange.</p>';return}
  const topic=selectedTopic(),done=exchangeProgress.done.includes(topic.id),fields=topic.fields;
  const roleChoices=["A","B"].map(r=>`<button class="role-button ${selectedRole===r?"selected":""}" data-role="${r}" ${isExchangeRunning?"disabled":""}>Student ${r}</button>`).join("");
  const roleCard=selectedRole==="A"
    ? `<div class="role-card"><div class="role-card-head"><h3>CARD FOR STUDENT A</h3><span>Tourist ? Missing information</span></div><p>You want to visit <b>${exEsc(topic.name)}</b>. Ask the Tourist Information officer for the missing details.</p><div class="card-lines">${fields.map((f,i)=>`<div class="card-line ${exchangePhase==="userA"&&exchangeIndex===i?"active-cue":""}"><b>${exEsc(f.label)}:</b><span>${exEsc(f.a)}</span></div>`).join("")}</div></div>`
    : `<div class="role-card"><div class="role-card-head"><h3>CARD FOR STUDENT B</h3><span>Tourist Information ? Complete information</span></div><p>You work at Tourist Information. Answer questions about <b>${exEsc(topic.name)}</b>.</p><div class="card-lines">${fields.map((f,i)=>`<div class="card-line ${exchangePhase==="userB"&&exchangeIndex===i?"active-cue":""}"><b>${exEsc(f.label)}:</b><span>${exEsc(f.b)}</span></div>`).join("")}</div></div>`;
  const samples=selectedRole==="A"
    ? [`T: Hi, I'm interested in visiting ${topic.name}. ${fields[0].question}`,...fields.slice(1).map(f=>`T: ${f.question}`),"T: Thank you for your help."]
    : ["TI: Hello. Can I help you?",...fields.map(f=>`TI: ${f.answer}`),"TI: You're welcome. Have a nice visit."];
  const prompt=exchangePrompt||(exchangePhase==="idle"?"Choose a role, then start the conversation.":"Get ready for your turn.");
  panel.className="exchange-practice";
  panel.innerHTML=`<div class="practice-head"><div><p class="eyebrow">INFORMATION GAP ? SPEAKING PRACTICE</p><h2>${exEsc(topic.name)}</h2><span class="image-source">Source card: ${exEsc(topic.source)}</span></div>${done?'<span class="topic-complete">Practiced</span>':""}</div><div class="role-select"><span>YOUR ROLE</span>${roleChoices}</div>${roleCard}<div class="turn-prompt"><strong>${isExchangeRunning?(exchangePhase.startsWith("bot")?"Partner is speaking":"Your turn"):"Conversation"}</strong>${exEsc(prompt)}</div><div class="exchange-controls"><button class="action-button primary" id="startExchange" ${isExchangeRunning?"disabled":""}>${isExchangeRunning?"Conversation in progress":"Start Conversation"}</button><button class="action-button" id="continueExchange" ${exchangePhase.startsWith("user")?"":"disabled"}>Continue</button><button class="action-button" id="stopExchange" ${isExchangeRunning?"":"disabled"}>Stop</button><button class="action-button" id="toggleExchangeSample" ${isExchangeRunning?"disabled":""}>${sampleVisible?"Hide My Sample":"Show My Sample"}</button></div><div class="sample-answer" ${sampleVisible?"":"hidden"}>${samples.map(x=>`<p>${exEsc(x)}</p>`).join("")}</div><div class="exchange-status" id="exchangeStatus">${exEsc(exchangeStatus)}</div><div class="audio-actions"><button id="recordExchange">Record My Voice</button><button id="stopRecordExchange" disabled>Stop Recording</button><button id="playExchangeRecording" ${exchangeAudioUrl?"":"disabled"}>Play Recording</button></div>`;
  panel.querySelectorAll("[data-role]").forEach(b=>b.onclick=()=>{selectedRole=b.dataset.role;exchangePrompt="";exchangeStatus="Choose a role, then start the conversation.";renderExchangePractice()});
  panel.querySelector("#startExchange").onclick=startExchangeConversation;
  panel.querySelector("#continueExchange").onclick=continueExchangeTurn;
  panel.querySelector("#stopExchange").onclick=()=>{stopExchangeConversation();exchangeStatus="Conversation stopped.";exchangePrompt="Select Start Conversation to begin again.";renderExchangePractice()};
  panel.querySelector("#toggleExchangeSample").onclick=()=>{sampleVisible=!sampleVisible;renderExchangePractice()};
  panel.querySelector("#recordExchange").onclick=startExchangeRecording;
  panel.querySelector("#stopRecordExchange").onclick=()=>stopExchangeRecording();
  panel.querySelector("#playExchangeRecording").onclick=()=>{if(exchangeAudioUrl)new Audio(exchangeAudioUrl).play()};
}
function speakExchangeLine(text,token){return new Promise(resolve=>{
  if(token!==exchangeToken)return resolve(false);
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){exchangeStatus="Speech playback is unavailable in this browser; continue using the role card.";return resolve(true)}
  exchangeStatus="Listening to your partner...";renderExchangePractice();
  const u=new SpeechSynthesisUtterance(text);u.lang="en-US";const voices=window.speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));if(voices.length)u.voice=voices.find(v=>/en-US|en-GB/i.test(v.lang))||voices[0];
  const done=()=>{if(exchangeSpeechResolve===resolve)exchangeSpeechResolve=null;resolve(token===exchangeToken)};exchangeSpeechResolve=resolve;u.onend=done;u.onerror=done;window.speechSynthesis.speak(u)
})}
function stopExchangeConversation(){exchangeToken++;isExchangeRunning=false;if(exchangeSpeechResolve){exchangeSpeechResolve(false);exchangeSpeechResolve=null}if(window.speechSynthesis)window.speechSynthesis.cancel()}
async function startExchangeConversation(){
  if(!selectedTopicId)return;stopExchangeConversation();isExchangeRunning=true;exchangeIndex=0;exchangeProgress.sessions++;saveExchangeProgress();renderExchangeStats();
  const topic=selectedTopic(),token=exchangeToken,fields=topic.fields;
  if(selectedRole==="A"){
    exchangePhase="botGreeting";exchangePrompt="The Tourist Information officer greets you.";renderExchangePractice();
    const ok=await speakExchangeLine("Hello. Can I help you?",token);if(!ok||token!==exchangeToken)return;
    exchangePhase="userA";exchangePrompt=`Introduce your visit and ask: ${fields[0].question}`;exchangeStatus="Say your part, then press Continue.";
  }else{
    exchangePhase="userGreeting";exchangePrompt="Greet the visitor: Hello. Can I help you.";exchangeStatus="Say your greeting, then press Continue.";
  }
  renderExchangePractice()
}
async function continueExchangeTurn(){
  if(!isExchangeRunning)return;const topic=selectedTopic(),fields=topic.fields,token=exchangeToken;
  const bot=async(text,nextPhase,nextPrompt)=>{exchangePhase="botSpeaking";exchangePrompt="Listen to the visitor.";renderExchangePractice();const ok=await speakExchangeLine(text,token);if(!ok||token!==exchangeToken)return false;exchangePhase=nextPhase;exchangePrompt=nextPrompt;exchangeStatus="Your turn. Say your part, then press Continue.";renderExchangePractice();return true};
  if(selectedRole==="A"){
    if(exchangePhase==="userA"){
      const index=exchangeIndex,next=index+1<fields.length?index+1:index;
      if(next!==index)exchangeIndex=next;
      await bot(fields[index].answer,index===fields.length-1?"userThanks":"userA",index===fields.length-1?"Thank the officer for the information.":fields[next].question);
    }else if(exchangePhase==="userThanks"){
      await bot("You're welcome. Have a nice visit.","done","The conversation is complete.");completeExchangePractice()
    }
  }else{
    if(exchangePhase==="userGreeting"){
      await bot(`Hi, I'm interested in visiting ${topic.name}. ${fields[0].question}`,"userB",`Answer the visitor's question about ${fields[0].label.toLowerCase()}.`);
    }else if(exchangePhase==="userB"){
      const answeredIndex=exchangeIndex;
      if(answeredIndex<fields.length-1){exchangeIndex++;await bot(fields[exchangeIndex].question,"userB",`Answer the visitor's question about ${fields[exchangeIndex].label.toLowerCase()}.`)}
      else await bot("Thank you for the information.","userGoodbye","Say: You're welcome. Have a nice visit.");
    }else if(exchangePhase==="userGoodbye"){
      exchangePhase="done";exchangePrompt="The conversation is complete.";completeExchangePractice()
    }
  }
}
function completeExchangePractice(){isExchangeRunning=false;if(!exchangeProgress.done.includes(selectedTopicId))exchangeProgress.done.push(selectedTopicId);saveExchangeProgress();renderExchangeStats();exchangePhase="done";exchangePrompt="The information exchange is complete.";exchangeStatus="Practice saved. Great work!";renderExchangePractice();renderExchangeTopics()}
async function startExchangeRecording(){
  const status=ex$("exchangeStatus");if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){status.textContent="Audio recording is not supported here. Try a recent browser on HTTPS or localhost.";return}
  try{exchangeStream=await navigator.mediaDevices.getUserMedia({audio:true});exchangeChunks=[];const rec=new MediaRecorder(exchangeStream);exchangeRecorder=rec;rec.ondataavailable=e=>{if(e.data.size)exchangeChunks.push(e.data)};rec.onstop=()=>{const blob=new Blob(exchangeChunks,{type:rec.mimeType||"audio/webm"});if(exchangeAudioUrl)URL.revokeObjectURL(exchangeAudioUrl);exchangeAudioUrl=URL.createObjectURL(blob);if(ex$("playExchangeRecording"))ex$("playExchangeRecording").disabled=false};rec.start();ex$("recordExchange").disabled=true;ex$("stopRecordExchange").disabled=false;status.textContent="Recording. Speak your role, then stop the recording.";
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(SR){exchangeRecognition=new SR();exchangeRecognition.lang="en-US";exchangeRecognition.continuous=true;exchangeRecognition.interimResults=true;exchangeRecognition.onresult=e=>{let heard="";for(let i=0;i<e.results.length;i++)heard+=e.results[i][0].transcript+" ";if(ex$("exchangeStatus"))ex$("exchangeStatus").textContent="Heard: "+heard};try{exchangeRecognition.start()}catch(_){}}
  }catch(_){status.textContent="Microphone access is unavailable. Allow microphone access and use HTTPS or localhost."}
}
function stopExchangeRecording(){if(exchangeRecognition){try{exchangeRecognition.stop()}catch(_){}exchangeRecognition=null}if(exchangeRecorder&&exchangeRecorder.state!=="inactive")exchangeRecorder.stop();if(exchangeStream){exchangeStream.getTracks().forEach(t=>t.stop());exchangeStream=null}exchangeRecorder=null;if(ex$("recordExchange"))ex$("recordExchange").disabled=false;if(ex$("stopRecordExchange"))ex$("stopRecordExchange").disabled=true}
ex$("topicSearch").addEventListener("input",renderExchangeTopics);renderExchangeStats();renderExchangeTopics();renderExchangePractice();
