const button = document.getElementById("theme-switcher-button");
const dropdown = document.getElementById("theme-dropdown");
const liveRegion = document.querySelector("[aria-live='polite']");
const body = document.body;
const glow = document.querySelector(".glow");
const flare = document.querySelector(".flare");

// Theme Effects Containers
const oceanEffects = document.getElementById("ocean-effects");
const forestEffects = document.getElementById("forest-effects");
const sunsetEffects = document.getElementById("sunset-effects");
const midnightEffects = document.getElementById("midnight-effects");

// Themes Array
const themes = [
  { name: 'neo-noir', message: 'Drenched in neon shadows — welcome to neo-noir realm.' },
  { name: 'sunset', message: 'Golden skies fading into magenta dreams.' },
  { name: 'cyberpunk', message: 'Dive into a futuristic glow of color and code.' },
  { name: 'ocean', message: 'Calm waves and fish swimming peacefully.' },
  { name: 'forest', message: 'Glowing insects illuminate the lush forest.' },
  { name: 'midnight', message: 'Stars twinkle softly across the midnight sky.' }
];

// Toggle Dropdown
button.addEventListener("click", () => {
  const isHidden = dropdown.hasAttribute("hidden");
  dropdown.toggleAttribute("hidden");
  button.setAttribute("aria-expanded", isHidden ? "true" : "false");
});

// Theme Selection
dropdown.querySelectorAll("li").forEach(li => {
  li.addEventListener("click", () => {
    const selectedTheme = li.textContent.trim().toLowerCase();
    body.className = '';
    body.classList.add(`theme-${selectedTheme}`);
    liveRegion.textContent = themes.find(t => t.name === selectedTheme)?.message || '';
    dropdown.hidden = true;
    button.setAttribute("aria-expanded", "false");

    // Clear all effects first
    [oceanEffects, forestEffects, sunsetEffects, midnightEffects].forEach(el => el.innerHTML = '');

    // Add theme-specific effects
    if (selectedTheme === "ocean") {
      for(let i=0;i<15;i++){
        const fish = document.createElement("div");
        fish.classList.add("ocean-fish");
        fish.style.top = `${Math.random()*80}vh`;
        fish.style.animationDuration = `${4 + Math.random()*3}s`;
        oceanEffects.appendChild(fish);
      }
    } else if (selectedTheme === "forest") {
      for(let i=0;i<20;i++){
        const insect = document.createElement("div");
        insect.classList.add("insect");
        insect.style.top = `${Math.random()*90}vh`;
        insect.style.left = `${Math.random()*90}vw`;
        insect.style.animationDuration = `${2 + Math.random()*2}s`;
        forestEffects.appendChild(insect);
      }
    } else if (selectedTheme === "sunset") {
      for(let i=0;i<10;i++){
        const bird = document.createElement("div");
        bird.classList.add("bird");
        bird.style.top = `${10 + Math.random()*20}vh`;
        bird.style.animationDuration = `${4 + Math.random()*3}s`;
        sunsetEffects.appendChild(bird);
      }
    } else if (selectedTheme === "midnight") {
      for(let i=0;i<50;i++){
        const star = document.createElement("div");
        star.classList.add("star");
        star.style.top = `${Math.random()*100}vh`;
        star.style.left = `${Math.random()*100}vw`;
        star.style.animationDuration = `${1 + Math.random()*2}s`;
        midnightEffects.appendChild(star);
      }
    }
  });
});

// Glow & Flare Cursor Movement
document.addEventListener("mousemove", e => {
  glow.style.top = `${e.clientY}px`;
  glow.style.left = `${e.clientX}px`;
  flare.style.top = `${e.clientY + (Math.random()*10-5)}px`;
  flare.style.left = `${e.clientX + (Math.random()*10-5)}px`;
});

const neoNoirEffects = document.createElement("div");
neoNoirEffects.classList.add("theme-effects");
document.body.appendChild(neoNoirEffects);

const cyberpunkEffects = document.createElement("div");
cyberpunkEffects.classList.add("theme-effects");
document.body.appendChild(cyberpunkEffects);

dropdown.querySelectorAll("li").forEach(li => {
  li.addEventListener("click", () => {
    const selectedTheme = li.textContent.trim().toLowerCase();
    body.className = '';
    body.classList.add(`theme-${selectedTheme}`);
    liveRegion.textContent = themes.find(t => t.name === selectedTheme)?.message || '';
    dropdown.hidden = true;
    button.setAttribute("aria-expanded", "false");

    // Clear all effects first
    [oceanEffects, forestEffects, sunsetEffects, midnightEffects, neoNoirEffects, cyberpunkEffects].forEach(el => el.innerHTML = '');

    // Add theme-specific effects
    if (selectedTheme === "ocean") {
      for(let i=0;i<15;i++){
        const fish = document.createElement("div");
        fish.classList.add("ocean-fish");
        fish.style.top = `${Math.random()*80}vh`;
        fish.style.animationDuration = `${4 + Math.random()*3}s`;
        oceanEffects.appendChild(fish);
      }
    } else if (selectedTheme === "forest") {
      for(let i=0;i<20;i++){
        const insect = document.createElement("div");
        insect.classList.add("insect");
        insect.style.top = `${Math.random()*90}vh`;
        insect.style.left = `${Math.random()*90}vw`;
        insect.style.animationDuration = `${2 + Math.random()*2}s`;
        forestEffects.appendChild(insect);
      }
    } else if (selectedTheme === "sunset") {
      for(let i=0;i<10;i++){
        const bird = document.createElement("div");
        bird.classList.add("bird");
        bird.style.top = `${10 + Math.random()*20}vh`;
        bird.style.animationDuration = `${4 + Math.random()*3}s`;
        sunsetEffects.appendChild(bird);
      }
    } else if (selectedTheme === "midnight") {
      for(let i=0;i<50;i++){
        const star = document.createElement("div");
        star.classList.add("star");
        star.style.top = `${Math.random()*100}vh`;
        star.style.left = `${Math.random()*100}vw`;
        star.style.animationDuration = `${1 + Math.random()*2}s`;
        midnightEffects.appendChild(star);
      }
    } else if (selectedTheme === "neo-noir") {
      for(let i=0;i<15;i++){
        const fog = document.createElement("div");
        fog.classList.add("neo-noir-fog");
        fog.style.top = `${Math.random()*90}vh`;
        fog.style.left = `${Math.random()*90}vw`;
        fog.style.animationDuration = `${5 + Math.random()*5}s`;
        neoNoirEffects.appendChild(fog);
      }
      for(let i=0;i<20;i++){
        const light = document.createElement("div");
        light.classList.add("neo-noir-light");
        light.style.top = `${Math.random()*100}vh`;
        light.style.left = `${Math.random()*100}vw`;
        light.style.animationDuration = `${1 + Math.random()*2}s`;
        neoNoirEffects.appendChild(light);
      }
    } else if (selectedTheme === "cyberpunk") {
      for(let i=0;i<25;i++){
        const line = document.createElement("div");
        line.classList.add("cyber-line");
        line.style.left = `${Math.random()*100}vw`;
        line.style.animationDuration = `${2 + Math.random()*2}s`;
        cyberpunkEffects.appendChild(line);
      }
      for(let i=0;i<15;i++){
        const particle = document.createElement("div");
        particle.classList.add("cyber-particle");
        particle.style.top = `${Math.random()*90}vh`;
        particle.style.left = `${Math.random()*100}vw`;
        particle.style.animationDuration = `${2 + Math.random()*3}s`;
        cyberpunkEffects.appendChild(particle);
      }
    }
  });
});
