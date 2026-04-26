// 1. Smooth Scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// 2. Mobile 'Q' Toggle Menu Logic
const mobileToggle = document.getElementById("mobile-toggle");
const navLinks = document.getElementById("nav-links");
const navItems = document.querySelectorAll(".nav-links li a");

if (mobileToggle) {
  mobileToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    
    // Modern look: Swap text for 'X' icon during dropdown
    if (navLinks.classList.contains("active")) {
      mobileToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
      mobileToggle.textContent = 'Q';
    }
  });
}

// Close mobile menu when any link is clicked inside it
navItems.forEach(item => {
  item.addEventListener("click", () => {
    navLinks.classList.remove("active");
    mobileToggle.textContent = 'Q';
  });
});

// 3. Robust Typewriter Effect Fix for Terminal Simulation (ZERO PAGE REFLOW)
const terminalBody = document.getElementById("terminal-body");

// Sequence of commands and outputs (derived from Quatidian AI brand)
const terminalScript = [
  { type: "p", text: "➜ ~ ./initialize_founder_mode.sh" },
  { type: "p", text: "> Booting Quatidian Nexus..." },
  { type: "p", text: "> Syncing Agentic Network..." },
  { type: "p", text: "> Validating NewsRoom pipelines..." },
  { type: "p", text: "> STATUS: 🟢 ONLINE" },
  { type: "i", text: "..." }, // Pause
  { type: "r", text: "me@dnsah: ~ Execute: ./quatidian --nexus start" },
  { type: "p", text: "> Starting Quatidian Nexus Entity..." },
  { type: "p", text: "> Initialization Complete." },
  { type: "i", text: "..." }, // Pause
  { type: "clear", text: "" }, // Special command to clear terminal
  { type: "r", text: "me@dnsah: ~ Quatidian entity initialized." },
  { type: "r", text: "me@dnsah: ~" },
];

function typeTerminalLine(index, callback) {
  if (index >= terminalScript.length) {
    callback();
    return;
  }

  const scriptItem = terminalScript[index];
  
  // Handle clear command
  if (scriptItem.type === "clear") {
    // Keep initial prompt, clear everything else
    const initialPrompt = terminalBody.querySelector('.initial-prompt');
    terminalBody.innerHTML = ''; 
    if (initialPrompt) terminalBody.appendChild(initialPrompt);
    setTimeout(() => typeTerminalLine(index + 1, callback), 500);
    return;
  }

  // Create a line element for the typed output (uses inner flex for cursor line)
  const line = document.createElement("div");
  line.classList.add("type-line");
  
  const spanText = document.createElement("span");
  spanText.classList.add("typed-text");
  
  // Define custom styles/prompts based on type
  if (scriptItem.type === "r") {
     const spanPrompt = document.createElement("span");
     spanPrompt.classList.add("initial-prompt");
     // Split prompt and typed part for 'r' types
     const promptPart = scriptItem.text.split(': ')[0];
     const typedPart = scriptItem.text.split(': ')[1];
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

  line.appendChild(spanText);
  line.appendChild(spanCursor);
  terminalBody.appendChild(line);

  // Set typing speed based on line content
  let typeSpeed = 50; 
  if (scriptItem.type === "p") typeSpeed = 20; // Fast for plain output
  if (scriptItem.type === "i") typeSpeed = 1000; // Pause logic

  // If this line needs typing effect (type 'r')
  if (scriptItem.type === "r") {
     const textToType = scriptItem.text.split(': ')[1];
     spanText.textContent = ''; // Clear typed text part first
     let charIndex = 0;
     const typeInterval = setInterval(() => {
        if (charIndex < textToType.length) {
           spanText.textContent += textToType.charAt(charIndex);
           charIndex++;
        } else {
           clearInterval(typeInterval);
           spanCursor.remove(); // Remove cursor when typed line finishes
           setTimeout(() => typeTerminalLine(index + 1, callback), 200); // Small pause before next line
        }
     }, 60); // Speed for typing commands
  } else {
     // For instant output lines (p, i)
     spanCursor.remove(); // Ensure no multiple cursors
     setTimeout(() => typeTerminalLine(index + 1, callback), typeSpeed);
  }
}

// 4. Scroll Animations (Intersection Observer)
const scrollElements = document.querySelectorAll('.animate-on-scroll');

const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15 
};

// Intersection Observer for fade-up animations
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      // Stop observing once animated
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

scrollElements.forEach((el) => {
  observer.observe(el);
});

// Intersection Observer specifically to start the terminal typing sequence when in view
const heroSection = document.querySelector('.hero');
const typeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
       // Start the sequence after a slight delay
       setTimeout(() => {
          // Robust Loop Logic: Start typing from beginning
          typeTerminalLine(0, () => {
             // Sequence complete logic (optional loop or stop)
             console.log("Terminal Nexus booted.");
          });
       }, 1500); 
       typeObserver.unobserve(entry.target); // Trigger only once
    }
  });
}, { threshold: 0.2 }); // Trigger when 20% is visible

if(heroSection) typeObserver.observe(heroSection);



// Scroll to top when logo is clicked
const logo = document.querySelector('.logo');
if (logo) {
  logo.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}