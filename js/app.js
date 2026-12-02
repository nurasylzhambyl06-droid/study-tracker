/*
  Study Tracker — JavaScript starting point

  Intentionally no functionality is implemented.
  Build the JavaScript yourself and use the IDs in index.html
  to connect your code to the interface.
*/
let sessions = [
    { id: 1, subject: "JavaScript", duration: 60 },
    { id: 2, subject: "English", duration: 30 },
    { id: 3, subject: "Algorithms", duration: 30 }
];

function renderSessions(sessions) {
    const list = document.getElementById("session-list");

    list.innerHTML = "";

    for (let session of sessions) {
        const item = document.createElement("li");
        const button = document.createElement("button");
        button.textContent = "Delete";
        button.classList.add("delete-button");

        item.textContent = `${session.subject} — ${session.duration} minutes`;

        list.appendChild(item);
        item.appendChild(button);
        button.addEventListener("click", function(){
          deleteSession(session.id);
        });
    }
    let Update = updateStats(sessions);
        const study = document.getElementById("study-time");
        study.textContent = `${Update} min`;
        const tasks = document.getElementById("tasks-count");
        tasks.textContent = `${sessions.length}`;
}

loadSessions();
let nextId = calculateNextId(sessions);
renderSessions(sessions);

function addSession(event) {
    event.preventDefault();
    const field = document.getElementById("subject-input");
    let name = field.value.trim();
    if (name.length === 0) {
      alert("Invalid input");
      return;
    }
    const duration = document.getElementById("duration-input");
    let number = Number(duration.value);
    if (!Number.isFinite(number) || number <= 0) {
      alert("Invalid input");
      return;
    }
    sessions.push({id: nextId, subject: name.trim(), duration: number });
    nextId +=1;
    field.value = "";
    duration.value = "";
    refreshApp();
  }

function deleteSession(id){
  sessions = sessions.filter(function(session) {
    return session.id !== id;
  });
  refreshApp();
}

function updateStats(sessions){
  let total = 0;
  for (let session of sessions){
    total += session.duration;
  };
  return total;
}
document.getElementById("session-form")
    .addEventListener("submit", addSession);

function saveSessions(sessions){
  const save = JSON.stringify(sessions);
  localStorage.setItem("sessions", save);
}

function loadSessions() {
    const localdata = localStorage.getItem("sessions");

    if (localdata !== null) {
        sessions = JSON.parse(localdata);
    }
}
function calculateNextId(sessions) {
    let maxId = 0;

    for (let session of sessions) {
        if (session.id > maxId) {
            maxId = session.id;
        }
    }

    return maxId + 1;
}
function refreshApp() {
    saveSessions(sessions);
    renderSessions(sessions);
}

let seconds = 0;
let timerId = null;

function renderTimer(seco){
  const time = document.getElementById("timer-display");
  const min = Math.floor(seco/60);
  let MM = String(min).padStart(2, "0");
  const sec = seco%60;
  let SS = String(sec).padStart(2, "0");
  time.textContent = `${MM}:${SS}`;
}    
function startTimer(){
  if (timerId !== null){
    return;
  }
  timerId = setInterval(function(){
        seconds += 1;
        renderTimer(seconds);
  }, 1000);
}
const buttonStart = document.getElementById("start-timer"); 
buttonStart.addEventListener("click", function(){
          startTimer();
        });
const buttonPause = document.getElementById("pause-timer");
buttonPause.addEventListener("click", function(){
          pauseTimer();
        });
const buttonReset = document.getElementById("reset-timer");
buttonReset.addEventListener("click", function(){
          resetTimer();
        });
function pauseTimer(){
  clearInterval(timerId);
  timerId = null;
}
function resetTimer(){
  pauseTimer();
  seconds = 0;
  renderTimer(seconds);
}

function renderQuote(data) {
  const quoteText = document.getElementById("quote-text");
  quoteText.textContent = `"${data.quote}"`;
  const authorName = document.getElementById("quote-author");
  authorName.textContent = `${data.author}`;
}
async function getQuote(){
  const quoteText = document.getElementById("quote-text");
  quoteText.textContent = `Loading quote...`;
  const authorName = document.getElementById("quote-author");
  authorName.textContent = ``;
  buttonNewQuote.disabled = true;
  try{
    const response = await fetch("https://dummyjson.com/quotes/random");
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const data = await response.json();
    renderQuote(data);
  }catch(error){
    quoteText.textContent = `Something went wrong!`;
    console.error(error);
  }finally {
    buttonNewQuote.disabled = false;
}
}
const buttonNewQuote = document.getElementById("new-quote");
buttonNewQuote.addEventListener("click", function(){
          getQuote();
        });
getQuote();