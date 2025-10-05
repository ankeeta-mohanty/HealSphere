// Loader
window.addEventListener('load', () => {
  document.getElementById('loader').style.display = 'none';
});

// Scroll reveal for care sections
const fadeElements = document.querySelectorAll('.care-section, .icon-card');
window.addEventListener('scroll', () => {
  fadeElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if(rect.top < window.innerHeight - 100) {
      el.classList.add('fade-in');
    }
  });
});

// Scroll reveal animation
const revealElements = document.querySelectorAll(".fade-up");
window.addEventListener("scroll", () => {
  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
});

// Floating Chatbot
const chatIcon=document.getElementById('chat-icon');
const chatModal=document.getElementById('chat-modal');
const closeChat=document.getElementById('close-chat');
const chatBody=document.getElementById('chat-body');
const chatInput=document.getElementById('chat-input');
const voiceBtn=document.getElementById('voice-btn');

chatIcon.addEventListener('click',()=>{chatModal.style.display='flex';});
closeChat.addEventListener('click',()=>{chatModal.style.display='none';});

// Rule-Based AI
const solutions = {
  fever:"Drink fluids, rest, cool compress. Temp >102°F → consult doctor.",
  "minor cut":"Wash with clean water, apply antiseptic, cover with bandage.",
  headache:"Quiet space, drink water, use pain-relief balm if needed.",
  burns:"Cool under running water 10 mins, avoid ice/toothpaste.",
  "small wound":"Clean gently with saline, apply antiseptic spray.",
  vomiting:"Hydrate, no food for a few hours, visit vet if continues.",
  "injured wing":"Wrap gently, keep in ventilated box, minimal handling."
};

function askBot(question){
  question=question.toLowerCase();
  for(let key in solutions){
    if(question.includes(key)){return solutions[key];}
  }
  return "Sorry, I don't have a solution for that. Try rephrasing or consult a professional.";
}

chatInput.addEventListener('keypress',function(e){
  if(e.key==='Enter'){
    const userText=chatInput.value;
    chatBody.innerHTML+=`<p><b>You:</b> ${userText}</p>`;
    const botReply=askBot(userText);
    chatBody.innerHTML+=`<p><b>Bot:</b> ${botReply}</p>`;
    chatInput.value='';
    chatBody.scrollTop=chatBody.scrollHeight;
  }
});

// Voice input/output
let recognition,synth=window.speechSynthesis;
if('webkitSpeechRecognition' in window){
  recognition=new webkitSpeechRecognition();
  recognition.continuous=false;
  recognition.lang='en-US';
  recognition.interimResults=false;
  voiceBtn.addEventListener('click',()=>{
    recognition.start();
  });
  recognition.onresult=function(e){
    const text=e.results[0][0].transcript;
    chatInput.value=text;
    const botReply=askBot(text);
    chatBody.innerHTML+=`<p><b>You:</b> ${text}</p><p><b>Bot:</b> ${botReply}</p>`;
    chatBody.scrollTop=chatBody.scrollHeight;
    const utter=new SpeechSynthesisUtterance(botReply);
    synth.speak(utter);
  }
}