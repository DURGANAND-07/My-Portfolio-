// --- 1. Custom Magnetic Cursor Logic ---
const cursor = document.querySelector('.custom-cursor');
const ring = document.querySelector('.cursor-ring');
const interactiveEls = document.querySelectorAll('a, button, .interactive-el');

let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;
let isHovering = false;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    if (cursor) {
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
        cursor.style.opacity = 1; ring.style.opacity = 1;
    }
});

document.addEventListener('mouseleave', () => {
    if(cursor) { cursor.style.opacity = 0; ring.style.opacity = 0; }
});

function renderCursorRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    if (ring) {
        ring.style.left = ringX + 'px';
        ring.style.top = ringY + 'px';
    }
    requestAnimationFrame(renderCursorRing);
}
renderCursorRing();

interactiveEls.forEach(el => {
    el.addEventListener('mouseenter', () => { if(ring) ring.classList.add('hovering'); });
    el.addEventListener('mouseleave', () => { if(ring) ring.classList.remove('hovering'); });
});

// --- 2. Theme Toggle Logic ---
const themeBtn = document.getElementById('theme-toggle');
const html = document.documentElement;

// Force Light Mode on load unless dark is strictly saved
if (localStorage.getItem('theme') === 'dark') { 
    html.classList.remove('light'); 
} else {
    html.classList.add('light'); 
}

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        html.classList.toggle('light');
        localStorage.setItem('theme', html.classList.contains('light') ? 'light' : 'dark');
    });
}

// --- 3. CSS 3D Tilt Transforms ---
document.querySelectorAll('.tilt-wrapper').forEach(wrapper => {
    const card = wrapper.querySelector('.tilt-card');
    if (!card) return;
    
    wrapper.addEventListener('mousemove', (e) => {
        const rect = wrapper.getBoundingClientRect();
        const x = e.clientX - rect.left, y = e.clientY - rect.top;
        const centerX = rect.width / 2, centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -8; 
        const rotateY = ((x - centerX) / centerX) * 8;
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        card.classList.remove('resetting');
    });
    
    wrapper.addEventListener('mouseleave', () => {
        card.style.transform = `rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        card.classList.add('resetting');
    });
});

// --- 4. Smooth Scroll ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  });
});

// --- 5. Mobile Menu Toggle ---
const mobileToggle = document.getElementById("mobile-toggle");
const navLinks = document.getElementById("nav-links");
const navItems = document.querySelectorAll(".nav-links li a");

if (mobileToggle) {
  mobileToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    mobileToggle.innerHTML = navLinks.classList.contains("active") ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });
}

navItems.forEach(item => {
  item.addEventListener("click", () => {
    navLinks.classList.remove("active");
    if(mobileToggle) mobileToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

// --- 6. Advanced Terminal Boot & Dynamic Retyping Effect ---
const terminalBody = document.getElementById("terminal-body");
const terminalScript = [
  { type: "p", text: "➜ ~ ./initialize_developer_mode.sh" },
  { type: "p", text: "> Booting Quatidian Nexus..." },
  { type: "p", text: "> Syncing Agentic Network..." },
  { type: "i", text: "..." },
  { type: "clear", text: "" }
];

const typingFacts = [
  "// Current Focus\nBuilding Autonomous AI Agents.\n Learning by doing,",
  "// Objective\nAutomating workflows with n8n.\nStatus: 🟢 ONLINE",
  "// The Human Element\nFostering Tech Communities.",
  "<p>Learning is a lifelong journey. \nEvery line of code is a step forward.</p>"

]
let currentFactIndex = 0;
let isDeletingFact = false;
let currentFactChar = 0;
let dynamicTextSpan = null;

function typeDynamicFact() {
    if (!dynamicTextSpan) return;
    
    const currentFact = typingFacts[currentFactIndex];
    
    if (isDeletingFact) {
        dynamicTextSpan.textContent = currentFact.substring(0, currentFactChar - 1);
        currentFactChar--;
    } else {
        dynamicTextSpan.textContent = currentFact.substring(0, currentFactChar + 1);
        currentFactChar++;
    }
    
    let typeSpeed = isDeletingFact ? 15 : 40; 
    
    if (!isDeletingFact && currentFactChar === currentFact.length) {
        typeSpeed = 2500; 
        isDeletingFact = true;
    } else if (isDeletingFact && currentFactChar === 0) {
        isDeletingFact = false;
        currentFactIndex = (currentFactIndex + 1) % typingFacts.length;
        typeSpeed = 500; 
    }
    
    setTimeout(typeDynamicFact, typeSpeed);
}

function startDynamicTyping() {
    const line = document.createElement("div");
    line.classList.add("type-line");
    
    const spanPrompt = document.createElement("span");
    spanPrompt.classList.add("initial-prompt");
    spanPrompt.innerHTML = `me@dnsah: <span class="highlight">~</span>`;
    
    const contentWrapper = document.createElement("div");
    contentWrapper.style.flex = "1";
    
    dynamicTextSpan = document.createElement("span");
    dynamicTextSpan.classList.add("typed-text");
    
    const spanCursor = document.createElement("span");
    spanCursor.classList.add("cursor");
    spanCursor.textContent = "_";
    
    contentWrapper.appendChild(dynamicTextSpan);
    contentWrapper.appendChild(spanCursor);
    
    line.appendChild(spanPrompt);
    line.appendChild(contentWrapper);
    
    terminalBody.appendChild(line);
    setTimeout(typeDynamicFact, 500);
}

// BUG FIXED HERE: Added direct call to startDynamicTyping when boot ends
function typeTerminalLine(index) {
  if (!terminalBody) return;
  if (index >= terminalScript.length) {
    startDynamicTyping();
    return;
  }

  const scriptItem = terminalScript[index];
  
  if (scriptItem.type === "clear") {
    const initialPrompt = terminalBody.querySelector('.initial-prompt');
    terminalBody.innerHTML = ''; 
    if (initialPrompt) terminalBody.appendChild(initialPrompt);
    setTimeout(() => typeTerminalLine(index + 1), 500);
    return;
  }

  const line = document.createElement("div");
  line.classList.add("type-line");
  
  const contentWrapper = document.createElement("div");
  contentWrapper.style.flex = "1";

  const spanText = document.createElement("span");
  spanText.classList.add("typed-text");
  
  if (scriptItem.type === "r") {
     const spanPrompt = document.createElement("span");
     spanPrompt.classList.add("initial-prompt");
     const promptPart = scriptItem.text.split(': ')[0];
     const typedPart = scriptItem.text.split(': ')[1] || '';
     spanPrompt.innerHTML = `${promptPart}: <span class="highlight">Execute: ${typedPart}</span>`;
     line.appendChild(spanPrompt);
  } else {
     spanText.textContent = scriptItem.text;
  }

  const spanCursor = document.createElement("span");
  spanCursor.classList.add("cursor");
  spanCursor.textContent = "_";

  if (scriptItem.type === "p") {
     spanText.classList.add("prompt-arrow");
  }

  contentWrapper.appendChild(spanText);
  contentWrapper.appendChild(spanCursor);
  
  line.appendChild(contentWrapper);
  terminalBody.appendChild(line);

  let typeSpeed = 50; 
  if (scriptItem.type === "p") typeSpeed = 20; 
  if (scriptItem.type === "i") typeSpeed = 1000; 

  if (scriptItem.type === "r") {
     const textToType = scriptItem.text.split(': ')[1] || '';
     spanText.textContent = ''; 
     let charIndex = 0;
     const typeInterval = setInterval(() => {
        if (charIndex < textToType.length) {
           spanText.textContent += textToType.charAt(charIndex);
           charIndex++;
        } else {
           clearInterval(typeInterval);
           spanCursor.remove(); 
           setTimeout(() => typeTerminalLine(index + 1), 200); 
        }
     }, 60); 
  } else {
     spanCursor.remove(); 
     setTimeout(() => typeTerminalLine(index + 1), typeSpeed);
  }
}

// --- 7. GSAP-style Scroll Animations ---
const scrollElements = document.querySelectorAll('.animate-on-scroll, .fade-up');

const observerOptions = {
  root: null,
  rootMargin: '0px 0px -50px 0px',
  threshold: 0.15 
};

const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      obs.unobserve(entry.target);
    }
  });
}, observerOptions);

scrollElements.forEach(el => observer.observe(el));

// Trigger terminal typing when Hero is visible
const heroSection = document.querySelector('.hero');
const typeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
       setTimeout(() => typeTerminalLine(0), 800); 
       typeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 }); 

if(heroSection) typeObserver.observe(heroSection);
 
