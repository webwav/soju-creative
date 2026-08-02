const projects = [
  {
    id: "aeline",
    title: "Aeline",
    type: "business website",
    image: "./assets/soju-git-media/02_big-energy-CBcJ6FX0.jpg",
    description: "A polished business website built to introduce the brand clearly and guide visitors toward its services.",
    role: "creative direction / web design / build",
    brief: "Create a clear, modern online presence that translates the business into an easy digital experience.",
    deliverables: "Responsive website, visual system, page structure, and launch-ready build.",
    video: "./assets/website-aeline.mp4",
    poster: "./assets/poster-aeline.jpg"
  },
  {
    id: "spheralive",
    title: "SpheraLive",
    type: "business website",
    image: "./assets/soju-git-media/17_backstage-CSz6Zdqw.jpg",
    description: "A responsive business platform designed to communicate the brand, its offer, and its personality.",
    role: "creative direction / web design / build",
    brief: "Turn the business proposition into a digital experience that feels focused, credible, and easy to explore.",
    deliverables: "Responsive website, content structure, visual direction, and production build.",
    video: "./assets/website-spheralive.mp4",
    poster: "./assets/poster-spheralive.jpg"
  },
  {
    id: "xora",
    title: "DJ XORA",
    type: "personal website",
    image: "./assets/soju-git-media/07_festival-night-BUpFjxMO.jpg",
    description: "An artist portfolio that brings DJ XORA’s identity, sound, and booking information into one focused destination.",
    role: "creative direction / web design / build",
    brief: "Create an artist website that feels distinctive while keeping music, profile, and booking information easy to find.",
    deliverables: "One-page portfolio, responsive layout, artist profile, and external links.",
    video: "./assets/website-xora.mp4",
    poster: "./assets/poster-xora.jpg",
    url: "https://webwav.github.io/xora/"
  },
  {
    id: "sharonxu",
    title: "DJ Sharonxu",
    type: "personal website",
    image: "./assets/soju-git-media/13_on-the-decks-D-_Dq2II.jpg",
    description: "A personal DJ portfolio combining artist identity, selected media, performance energy, and contact information.",
    role: "creative direction / web design / build",
    brief: "Build a memorable digital home for the artist while keeping the experience fast, visual, and booking-friendly.",
    deliverables: "One-page portfolio, responsive layout, media sections, and contact links.",
    video: "./assets/website-sharonxu.mp4",
    poster: "./assets/poster-sharonxu.jpg",
    url: "https://sharonxu-wav.github.io/djsharonxu/"
  }
];

const accounts = [
  { id: "showty", title: "Showty", type: "fashion / community / shop", image: "./assets/soju-git-media/02_big-energy-CBcJ6FX0.jpg", description: "Social direction and content management for a fashion, lifestyle, and community-led account." },
  { id: "dewha", title: "Dewha", type: "beauty / skincare / makeup", image: "./assets/soju-git-media/17_backstage-CSz6Zdqw.jpg", description: "Beauty-first social content, product storytelling, and campaign concepts for skincare-infused makeup." }
];

const socialIdeas = [
  { title: "Creative reel idea 1", url: "https://www.instagram.com/reel/DaVAJ-iB5PD/", poster: "./assets/instagram-reel-1.jpg", video: "./assets/instagram-reel-1.mp4" },
  { title: "Creative reel idea 2", url: "https://www.instagram.com/reel/DbTBlGFzdvU/", poster: "./assets/instagram-reel-2.jpg", video: "./assets/instagram-reel-2.mp4" },
  { title: "Creative post idea 3", url: "https://www.instagram.com/p/DYRtR1sRhH1/", poster: "./assets/instagram-reel-3.jpg", video: "./assets/instagram-reel-3.mp4" },
  { title: "Creative reel idea 4", url: "https://www.instagram.com/reel/DXy1ovTBwEg/", poster: "./assets/instagram-reel-4.jpg" },
  { title: "Creative reel idea 5", url: "https://www.instagram.com/reel/DZCrEzMBwNO/", poster: "./assets/instagram-reel-5.jpg", video: "./assets/instagram-reel-5.mp4" }
];

const vfxWork = [
  {
    title: "Yadea Osta",
    type: "3D VFX · product film",
    video: "./assets/vfx-yadea-osta.mp4",
    poster: "./assets/vfx-yadea-osta-poster.jpg"
  },
  {
    title: "GARUDAKU",
    type: "3D VFX · cinematic film",
    video: "./assets/vfx-garudaku.mp4",
    poster: "./assets/vfx-garudaku-poster.jpg"
  },
  {
    title: "Oxygen id",
    type: "3D VFX · commercial film",
    youtubeId: "oX5nMJhWZ4I",
    url: "https://youtu.be/oX5nMJhWZ4I"
  }
];

const content = document.querySelector("#finder-content");
const windowTitle = document.querySelector("#window-title");
const pathLabel = document.querySelector("#toolbar-path-label");
const itemCount = document.querySelector("#item-count");
const phoneClock = document.querySelector("#phone-clock");
const phoneWallpaper = document.querySelector(".phone-wallpaper");
const phoneWallpaperSource = phoneWallpaper?.querySelector("source[data-src]");
const dialog = document.querySelector(".finder-window");
const history = ["overview"];

function appIcon(project) {
  return `<button class="app-icon" type="button" data-project="${project.id}"><span class="app-image"><img src="${project.image}" alt="${project.title} placeholder" /></span><strong>${project.title}</strong><small>${project.type}</small></button>`;
}

function socialIdeaCard(idea) {
  if (idea.video) {
    return `<article class="instagram-reel-card"><video class="instagram-native-video" controls playsinline preload="none" poster="${idea.poster}" aria-label="${idea.title}"><source src="${idea.video}" type="video/mp4" /></video><a href="${idea.url}" target="_blank" rel="noreferrer" aria-label="Open ${idea.title} on Instagram">Instagram ↗</a></article>`;
  }
  return `<a class="instagram-reel-card instagram-reel-link" href="${idea.url}" target="_blank" rel="noreferrer" aria-label="Watch ${idea.title} on Instagram"><span class="instagram-reel-media"><img src="${idea.poster}" width="360" height="640" decoding="async" alt="${idea.title} preview" /></span><strong>Watch on Instagram ↗</strong></a>`;
}

function vfxWorkCard(item) {
  const media = item.youtubeId
    ? `<iframe loading="lazy" src="https://www.youtube-nocookie.com/embed/${item.youtubeId}?rel=0" title="${item.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`
    : `<video class="portfolio-native-video" controls playsinline preload="none" poster="${item.poster}" aria-label="${item.title} ${item.type}"><source src="${item.video}" type="video/mp4" /></video>`;
  const link = item.url ? `<a href="${item.url}" target="_blank" rel="noreferrer" aria-label="Open ${item.title} on YouTube">YouTube ↗</a>` : "";
  return `<article class="website-video-card vfx-card">${media}<div><span>${item.type}</span><strong>${item.title}</strong>${link}</div></article>`;
}

function render(view = "overview", push = true) {
  dialog.classList.remove("is-hidden", "is-minimized");
  if (push && history[history.length - 1] !== view) history.push(view);
  if (view === "overview") {
    windowTitle.textContent = "Applications";
    pathLabel.textContent = "Applications";
    itemCount.textContent = "6 items";
    content.innerHTML = `<div class="apps-grid"><button class="app-icon" type="button" data-view="accounts"><span class="app-image folder"><span>02</span></span><strong>Managed Accounts</strong><small>showty · dewha</small></button><button class="app-icon" type="button" data-view="work"><span class="app-image folder"><span>WORK</span></span><strong>Work</strong><small>6 projects</small></button><button class="app-icon" type="button" data-view="reel"><span class="app-image app-video">▶</span><strong>Soju Reel</strong><small>video / 00:45</small></button><button class="app-icon" type="button" data-view="services"><span class="app-image app-text">✳</span><strong>Services</strong><small>what we do</small></button><button class="app-icon" type="button" data-view="team"><span class="app-image folder"><span>02</span></span><strong>Team</strong><small>two founders</small></button><button class="app-icon" type="button" data-view="contact"><span class="app-image app-text">@</span><strong>Contact</strong><small>let's work</small></button><button class="app-icon" type="button" data-view="readme"><span class="app-image app-text">A</span><strong>Read Me</strong><small>start here</small></button></div>`;
  } else if (view === "accounts") {
    windowTitle.textContent = "Managed Accounts";
    pathLabel.textContent = "Managed Accounts";
    itemCount.textContent = `${accounts.length} accounts`;
    content.innerHTML = `<div class="apps-grid">${accounts.map((account) => `<button class="app-icon" type="button" data-account="${account.id}"><span class="app-image"><img src="${account.image}" alt="${account.title} placeholder" /></span><strong>${account.title}</strong><small>${account.type}</small></button>`).join("")}</div>`;
  } else if (view === "work") {
    windowTitle.textContent = "Websites";
    pathLabel.textContent = "Websites";
    itemCount.textContent = `${projects.length} sites · zero templates`;
    content.innerHTML = `<h2 class="panel-heading">Websites that understood the assignment.</h2><p class="finder-copy">Business, personal brand, or DJ portfolio—we build digital homes with actual personality. Scroll, press play, and see the receipts.</p><div class="website-video-stack">${projects.map((project) => `<article class="website-video-card"><video controls playsinline preload="none" poster="${project.poster}" src="${project.video}" aria-label="${project.title} website walkthrough"></video><div><span>${project.type}</span><strong>${project.title}</strong></div></article>`).join("")}</div>`;
  } else if (view === "reel") {
    windowTitle.textContent = "Soju Reel";
    pathLabel.textContent = "Soju Reel";
    itemCount.textContent = "1 video";
    content.innerHTML = `<div class="reel-panel"><video controls playsinline poster="./assets/soju-git-media/09_in-the-mix-E3Z0M26O.jpg" src="./assets/soju-git-media/09_in-the-mix-DV-eIhFN.mp4"></video><div class="reel-caption">soju creative team / selected work reel / replace with final edit</div></div>`;
  } else if (view === "services") {
    windowTitle.textContent = "Content";
    pathLabel.textContent = "Content";
    itemCount.textContent = "4 boards · 3 VFX films · 5 social ideas";
    content.innerHTML = `<h2 class="panel-heading">From concept to “wait, send me that.”</h2><p class="finder-copy">We build social-first content systems that keep your brand consistent, culturally tapped in, and ready to post everywhere. Pretty, strategic, and made to stop the scroll.</p><h3 class="content-section-heading">Moodboards before the magic</h3><div class="moodboard-grid"><article class="moodboard-card"><img src="./assets/concept-moodboard-fashion.png" alt="Fashion and beauty campaign concept moodboard featuring Asian models" /><div><strong>Fashion + Beauty</strong><span>Visual direction</span></div></article><article class="moodboard-card"><img src="./assets/concept-moodboard-activewear.png" alt="Activewear and streetwear campaign concept moodboard featuring Asian models" /><div><strong>Activewear + Streetwear</strong><span>Visual direction</span></div></article></div><h3 class="content-section-heading">Brands we’ve cooked for</h3><div class="moodboard-grid"><article class="moodboard-card"><img src="./assets/past-client-dewha.png" alt="Dewha social media content grid" /><div><strong>Dewha</strong><span>Past client</span></div></article><article class="moodboard-card"><img src="./assets/past-client-showty.png" alt="Showty social media content grid" /><div><strong>Showty</strong><span>Past client</span></div></article></div><h4 class="portfolio-subheading">3D VFX</h4><div class="website-video-stack vfx-work-stack">${vfxWork.map(vfxWorkCard).join("")}</div><h3 class="content-section-heading">Ideas with replay value</h3><div class="instagram-reel-grid">${socialIdeas.map(socialIdeaCard).join("")}</div><h3 class="content-section-heading">How we make it happen</h3><div class="panel-list"><div class="panel-row"><strong>Planning</strong><span>Content pillars, calendars, references, and big-idea energy.</span></div><div class="panel-row"><strong>Production</strong><span>Reels, TikToks, Stories, carousels, and campaign assets.</span></div><div class="panel-row"><strong>Editing</strong><span>Pacing, captions, sound, transitions, color—the whole sauce.</span></div><div class="panel-row"><strong>Publishing</strong><span>Platform-ready exports, copy coordination, and keeping the account alive and consistent.</span></div></div>`;
  } else if (view === "tools") {
    windowTitle.textContent = "Tools";
    pathLabel.textContent = "Tools";
    itemCount.textContent = "the creative stack";
    content.innerHTML = `<h2 class="panel-heading">The stack behind the slay.</h2><p class="finder-copy">Software changes. Taste, timing, and elite file naming stay mandatory.</p><div class="panel-list"><div class="panel-row"><strong>Editing</strong><span>Premiere Pro · After Effects · CapCut</span></div><div class="panel-row"><strong>Design</strong><span>Photoshop · Illustrator · Canva</span></div><div class="panel-row"><strong>Workflow</strong><span>AI copilots · coding tools · organized chaos</span></div></div>`;
  } else if (view === "qualifications") {
    windowTitle.textContent = "Why SOJU?";
    pathLabel.textContent = "Why SOJU?";
    itemCount.textContent = "4 very good reasons";
    content.innerHTML = `<h2 class="panel-heading">Okay, but why SOJU?</h2><p class="finder-copy">Tiny team. Big range. Sharp taste. Zero layers of “let me check with the department.”</p><div class="panel-list"><div class="panel-row"><strong>Direction</strong><span>Concepts and visual worlds built for the scroll.</span></div><div class="panel-row"><strong>Editing</strong><span>Pacing, motion, color, sound, and cutdowns that actually hit.</span></div><div class="panel-row"><strong>Management</strong><span>Calendars, publishing rhythms, and keeping your brand from looking confused.</span></div><div class="panel-row"><strong>Culture</strong><span>Fashion, beauty, travel, nightlife, and entertainment—we speak fluent internet.</span></div></div>`;
  } else if (view === "pricing") {
    windowTitle.textContent = "Pricing";
    pathLabel.textContent = "Pricing";
    itemCount.textContent = "custom, always";
    content.innerHTML = `<h2 class="panel-heading">No copy-paste packages over here.</h2><p class="finder-copy">Every project gets its own recipe. Let’s grab coffee, talk through the brief, timeline, references, and deliverables, then build the package that actually makes sense.</p><div class="classic-card"><h3>Let’s talk numbers.</h3><p><a href="https://wa.me/6285117695184" target="_blank" rel="noreferrer">Get a quote on WhatsApp ↗</a></p></div>`;
  } else if (view === "instagram") {
    windowTitle.textContent = "Instagram";
    pathLabel.textContent = "Instagram";
    itemCount.textContent = "2 accounts · many side quests";
    content.innerHTML = `<h2 class="panel-heading">Find us in the wild.</h2><p class="finder-copy">Work, process, DJ life, questionable sleep schedules, and the occasional serve.</p><div class="contact-grid"><a href="https://instagram.com/sharonxxuu" target="_blank" rel="noreferrer"><span>instagram</span>@sharonxxuu ↗</a><a href="https://instagram.com/jnth.d" target="_blank" rel="noreferrer"><span>instagram</span>@jnth.d ↗</a></div>`;
  } else if (view === "clock") {
    const now = new Date();
    windowTitle.textContent = "Clock";
    pathLabel.textContent = "Clock";
    itemCount.textContent = "Jakarta time, baby";
    content.innerHTML = `<h2 class="panel-heading">${now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}</h2><p class="finder-copy">${now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}<br />Asia/Jakarta</p><div class="classic-card"><h3>Coffee o’clock?</h3><p>Oh-hooo… looks like it’s coffee-chat o’clock. Tell us what your brand needs; we’ll bring the ideas.</p></div>`;
  } else if (view === "call") {
    windowTitle.textContent = "Call";
    pathLabel.textContent = "Call";
    itemCount.textContent = "0 missed calls";
    content.innerHTML = `<h2 class="panel-heading">Nice try.</h2><p class="finder-copy">SOJU is currently pretending not to see the phone ring.</p>`;
  } else if (view === "mail") {
    windowTitle.textContent = "Mail";
    pathLabel.textContent = "Mail";
    itemCount.textContent = "9,999 unread";
    content.innerHTML = `<h2 class="panel-heading">Inbox zero-ish.</h2><p class="finder-copy">For actual work, email <a href="mailto:djsharonxu@gmail.com">djsharonxu@gmail.com</a>.</p>`;
  } else if (view === "settings") {
    windowTitle.textContent = "Settings";
    pathLabel.textContent = "Settings";
    itemCount.textContent = "creative mode: on";
    content.innerHTML = `<h2 class="panel-heading">Default settings: creatively wired.</h2><p class="finder-copy">Born creative. Professionally unserious. Very serious about the work.</p><div class="classic-card"><h3>SOJU mode</h3><p>Y2K nostalgia: maxed out<br />Creative energy: fully charged<br />Boring ideas: blocked<br />Corporate speak: muted</p></div>`;
  } else if (view === "team") {
    windowTitle.textContent = "Team";
    pathLabel.textContent = "Team";
    itemCount.textContent = "2 founders";
    content.innerHTML = `<h2 class="panel-heading">Two perspectives.</h2><p class="finder-copy">Soju Creative Team is a two-person studio made by Sharon Xu and her co-founder. One shared taste, two different instincts, and a love for work with rhythm.</p><div class="team-grid"><article class="classic-card"><h3>Sharon Xu</h3><p>Creative direction, editing, visual rhythm, and making the idea feel replayable.</p></article><article class="classic-card"><h3>Co-founder 02</h3><p>Production, ideas, strategy, and the other half of the Soju point of view.</p></article></div>`;
  } else if (view === "contact") {
    windowTitle.textContent = "Contact";
    pathLabel.textContent = "Contact";
    itemCount.textContent = "3 links";
    content.innerHTML = `<h2 class="panel-heading">Let's work.</h2><p class="finder-copy">For campaigns, social edits, events, artist content, or a good idea with nowhere to go yet.</p><div class="contact-grid"><a href="mailto:djsharonxu@gmail.com"><span>email</span>djsharonxu@gmail.com ↗</a><a href="https://wa.me/6285117695184" target="_blank" rel="noreferrer"><span>whatsapp</span>+62 851 1769 5184 ↗</a><a href="https://instagram.com/sharonxxuu" target="_blank" rel="noreferrer"><span>instagram</span>@sharonxxuu ↗</a></div>`;
  } else if (view === "readme") {
    windowTitle.textContent = "About SOJU";
    pathLabel.textContent = "About SOJU";
    itemCount.textContent = "2 brains · 1 studio";
    content.innerHTML = `<div class="finder-intro"><div><h2>Hi, we’re SOJU Creative.</h2><p>SOJU = <strong>SharOnxu + JUe’n</strong>. We’re a South Jakarta DJ duo with two creative brains, too many tabs open, and a soft spot for ideas that hit.</p><p>We make social-first content, edits, websites, and visual worlds for fashion, beauty, travel, music, and entertainment brands.</p></div><aside class="finder-aside"><strong>system profile</strong><span>mini studio energy</span><span>powered by ampedmedia.id</span><span>south jakarta based</span><span>available worldwide</span><span>culturally online</span></aside></div>`;
  }
  bindViewButtons();
  bindProjectButtons();
  bindAccountButtons();
}

function openAccount(accountId) {
  const account = accounts.find((item) => item.id === accountId);
  if (!account) return;
  history.push(`account:${account.id}`);
  windowTitle.textContent = account.title;
  pathLabel.textContent = `Managed Accounts / ${account.title}`;
  itemCount.textContent = "1 account";
  content.innerHTML = `<div class="finder-intro"><div><h2>${account.title}</h2><p>${account.description}</p><div class="finder-aside"><strong>role</strong><span>${account.type}</span><span>management / concept / edit</span></div></div><div class="window-project"><img src="${account.image}" alt="${account.title} placeholder" /><span>${account.type}</span></div></div><div class="panel-list"><div class="panel-row"><strong>Content direction</strong><span>Social posts, reels, campaign visuals, and an adaptable visual language for the brand.</span></div><div class="panel-row"><strong>Selected boards</strong><span>Concept boards and social references are shown as direction until final published assets are added.</span></div></div>`;
  bindViewButtons();
}

function openProject(projectId) {
  const project = projects.find((item) => item.id === projectId);
  if (!project) return;
  history.push(`project:${project.id}`);
  windowTitle.textContent = project.title;
  pathLabel.textContent = `Work / ${project.title}`;
  itemCount.textContent = "1 project";
  content.innerHTML = `<div class="finder-intro"><div><h2>${project.title}</h2><p>${project.description}</p><div class="finder-aside"><strong>role</strong><span>${project.role}</span><span>selected client project</span></div></div><div class="window-project"><img src="${project.image}" alt="${project.title} project preview" /><span>${project.type}</span></div></div><div class="panel-list"><div class="panel-row"><strong>Brief</strong><span>${project.brief}</span></div><div class="panel-row"><strong>Deliverables</strong><span>${project.deliverables}</span></div></div>`;
  bindViewButtons();
}

function bindViewButtons() {
  content.querySelectorAll("[data-view]").forEach((button) => button.addEventListener("click", () => render(button.dataset.view)));
}

function bindProjectButtons() {
  content.querySelectorAll("[data-project]").forEach((button) => button.addEventListener("click", () => openProject(button.dataset.project)));
}

function bindAccountButtons() {
  content.querySelectorAll("[data-account]").forEach((button) => button.addEventListener("click", () => openAccount(button.dataset.account)));
}

document.querySelectorAll("[data-view]:not([data-view='back'])").forEach((button) => button.addEventListener("click", () => render(button.dataset.view)));
document.querySelectorAll(".desktop-app[data-account]").forEach((button) => button.addEventListener("click", () => openAccount(button.dataset.account)));
document.querySelector("[data-view='back']")?.addEventListener("click", () => {
  if (history.length > 1) history.pop();
  render(history[history.length - 1] || "overview", false);
});
document.querySelector(".control.close")?.addEventListener("click", () => { document.querySelector(".finder-window").classList.toggle("is-hidden"); });
document.querySelector(".control.minimize")?.addEventListener("click", () => { document.querySelector(".finder-window").classList.toggle("is-minimized"); });
document.querySelector(".control.zoom")?.addEventListener("click", () => { document.querySelector(".finder-window").classList.toggle("is-zoomed"); });

content.addEventListener("play", (event) => {
  if (!event.target.matches(".instagram-native-video, .portfolio-native-video")) return;
  content.querySelectorAll(".instagram-native-video, .portfolio-native-video").forEach((video) => {
    if (video !== event.target) video.pause();
  });
}, true);

function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  const menuClock = document.querySelector("#clock");
  if (menuClock) menuClock.textContent = now.toLocaleDateString("en-US", { weekday: "short" }) + " " + time;
  if (phoneClock) phoneClock.textContent = time;
}

updateClock();
setInterval(updateClock, 30000);
render("overview", false);
dialog.classList.add("is-hidden");

function startWallpaper() {
  if (!phoneWallpaper || !phoneWallpaperSource || phoneWallpaperSource.src) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = navigator.connection?.saveData;
  if (reducedMotion || saveData) return;
  phoneWallpaperSource.src = phoneWallpaperSource.dataset.src;
  phoneWallpaper.load();
  phoneWallpaper.play().catch(() => {});
}

window.addEventListener("load", () => {
  window.setTimeout(startWallpaper, 1800);
}, { once: true });
