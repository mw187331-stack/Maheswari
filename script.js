// Greeting that changes by time of day (local)
(function setGreeting(){
  const h = new Date().getHours();
  const hello = document.getElementById("helloText");
  if(!hello) return;
  if(h < 12) hello.textContent = "Good morning!";
  else if(h < 18) hello.textContent = "Good afternoon!";
  else hello.textContent = "Good evening!";
})();

// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
if (navToggle && navMenu){
  navToggle.addEventListener("click", () => {
    const open = navMenu.classList.toggle("show");
    navToggle.setAttribute("aria-expanded", String(open));
  });
}

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Simple client-side contact form handler (no backend required)
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");
if (form){
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    // Basic validation
    if(!data.name || !data.email || !data.message){
      note.textContent = "Please fill out all fields.";
      return;
    }
    // Pretend to send (you can connect a real backend or Google Forms later)
    note.textContent = "Thanks! Your message has been recorded locally.";
    // Optional: store locally so you can see it in DevTools > Application > Local Storage
    const msgs = JSON.parse(localStorage.getItem("messages") || "[]");
    msgs.push({ ...data, at: new Date().toISOString() });
    localStorage.setItem("messages", JSON.stringify(msgs));
    form.reset();
  });
}