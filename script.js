const projekte = [
  { name: "Digital-Wardrobe", text: "Daily Ki outfit picker mit klamotten bewertung durch Gemini.", technik: "HTML, CSS, Python", link: "https://github.com/bread1405/digital-wardrobe" },
  { name: "githublinktransformer", text: "Ein Tool, um GitHubIssues Links in Discord gerechte markdowns zu transformieren.", technik: "Python", link: "https://github.com/bread1405/githublinktransformer" },
  { name: "Personal-Website", text: "Eine website über mich und meine projekte.", technik: "HTML, CSS, JavaScript", link: "https://github.com/bread1405/personal-website" },
  { name: "Krume", text: "A very simple Browser with an Ad-Blocker.", technik: "HTML, JavaScript", link: "https://github.com/bread1405/Krume" },
];


const liste = document.getElementById("projekte-liste");
const beobachter = new IntersectionObserver(eintraege => {
  eintraege.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("sichtbar"); beobachter.unobserve(e.target); }
  });
});

for (const p of projekte) {
  const karte = document.createElement("a");
  karte.className = "karte";
  karte.href = p.link;
  karte.target = "_blank";
  karte.rel = "noopener";
  const url = new URL(p.link, location.href);
  const name = url.pathname.split("/")[1];
  if (url.hostname.endsWith("github.com") && name) {
    const besitzer = document.createElement("div");
    besitzer.className = "besitzer";
    const bild = document.createElement("img");
    bild.src = `https://github.com/${name}.png?size=112`;
    bild.alt = "";
    bild.onerror = () => bild.remove(); 
    besitzer.append(bild, name);
    karte.append(besitzer);
  }
  for (const [tag, inhalt] of [["h3", p.name], ["p", p.text], ["small", p.technik]]) {
    const el = document.createElement(tag);
    el.textContent = inhalt;
    karte.append(el);
  }
  liste.append(karte);
  beobachter.observe(karte);
}


const kopf = document.getElementById("start");
const planet = document.getElementById("planet");

function uebergang() {
  const p = Math.min(scrollY / innerHeight, 1);
  planet.style.transform = `translate(-50%, ${p * 40}vh)`;
  planet.style.opacity = 1 - p;

  kopf.style.opacity = kopf.offsetHeight <= innerHeight * 1.1 ? 1 - p * 1.2 : 1;
}
addEventListener("scroll", uebergang, { passive: true });

const canvas = document.getElementById("sterne");
const ctx = canvas.getContext("2d");
let sterne = [];

function neuerHimmel() {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
  sterne = Array.from({ length: Math.floor(canvas.width * canvas.height / 4000) }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.3 + 0.2,
    vx: -(Math.random() * 12 + 4),   
    vy: Math.random() * 6 + 2,       
  }));
  uebergang();
}

let vorher = 0;

function zeichnen(zeit = 0) {
  const sekunden = Math.min((zeit - vorher) / 1000, 0.05);
  vorher = zeit;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#fff";
  for (const s of sterne) {
    s.x = (s.x + s.vx * sekunden + canvas.width) % canvas.width;
    s.y = (s.y + s.vy * sekunden) % canvas.height;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, 6.28);
    ctx.fill();
  }
  requestAnimationFrame(zeichnen);
}

let breite = innerWidth;
addEventListener("resize", () => {
  if (innerWidth !== breite) { breite = innerWidth; neuerHimmel(); }
});

neuerHimmel();
requestAnimationFrame(zeichnen);
