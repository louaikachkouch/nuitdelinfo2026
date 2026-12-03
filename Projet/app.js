const exhibits = [
  {
    year: 2008, title: "La banque de lait du quartier", category: "santé", categoryLabel: "Santé",
    story: "Des maternités relient leurs réserves de lait humain pour qu'aucun nouveau-né fragile ne manque de force.",
    impact: "Une logistique solidaire, coordonnée entre hôpitaux et familles, a rendu le don plus accessible.",
    inspired: "Les lactariums, les banques de sang et toutes les solidarités de proximité.",
    collection: "permanente",
  },
  {
    year: 2011, title: "Des graines qui se souviennent", category: "climat", categoryLabel: "Climat",
    story: "Des agricultrices créent des cartes ouvertes des semences locales, enrichies à chaque récolte.",
    impact: "La diversité cultivée devient un patrimoine partagé plutôt qu'une information perdue.",
    inspired: "Les banques de semences paysannes et les savoirs agricoles transmis de génération en génération.",
    collection: "permanente",
  },
  {
    year: 2014, title: "Le réseau des mains", category: "société", categoryLabel: "Solidarité",
    story: "Un système hors ligne permet aux voisins d'organiser entraide et visites lorsque le réseau s'éteint.",
    impact: "Les personnes isolées sont retrouvées plus vite lors des épisodes de chaleur.",
    inspired: "Les réseaux de voisinage, les radios locales et les plans canicule.",
    collection: "temporaire",
  },
  {
    year: 2017, title: "La carte des étoiles à portée de main", category: "espace", categoryLabel: "Espace",
    story: "Un planétarium de poche projette les constellations sur les murs des écoles sans connexion.",
    impact: "L'astronomie devient une expérience commune, même loin des grandes villes.",
    inspired: "Les cartes du ciel, les clubs d'astronomie et les logiciels libres.",
    collection: "permanente",
  },
  {
    year: 2020, title: "La serre qui veille", category: "climat", categoryLabel: "Climat",
    story: "Des capteurs simples, réparables et documentés préviennent les jardiniers avant le manque d'eau.",
    impact: "Les potagers partagés réduisent le gaspillage et apprennent à lire le sol.",
    inspired: "L'agroécologie et la culture du faire soi-même.",
    collection: "permanente",
  },
  {
    year: 2023, title: "Le dictionnaire des gestes", category: "technologie", categoryLabel: "Technologie",
    story: "Une bibliothèque vidéo ouverte traduit les langues des signes régionales en gestes consultables.",
    impact: "Des communautés sourdes documentent leurs langues et les transmettent sans les uniformiser.",
    inspired: "Les archives communautaires et les outils numériques accessibles.",
    collection: "temporaire",
  },
  {
    year: 2026, title: "La nuit qui rassemble", category: "société", categoryLabel: "Éducation",
    story: "Une nuit entière, des équipes inventent ensemble des réponses aux défis de leur époque.",
    impact: "La création numérique devient un prétexte joyeux pour apprendre, coopérer et transmettre.",
    inspired: "La Nuit de l'Info et toutes les communautés qui construisent en commun.",
    collection: "permanente",
  },
  {
    year: 2029, title: "Le parapluie à sieste", category: "insolite", categoryLabel: "Insolite",
    story: "Une ombrelle pliable se transforme en coin d'ombre et de repos pour les bancs sans arbre.",
    impact: "Les rues accueillent de courtes pauses fraîches, partagées et accessibles à tous.",
    inspired: "Le concours Lépine, les siestes urbaines et le droit de ne rien faire.",
    collection: "temporaire",
  },
  {
    year: 2032, title: "Le souffle commun", category: "santé", categoryLabel: "Santé",
    story: "Des dispensaires mobiles prêtent des outils de diagnostic et forment des relais locaux.",
    impact: "Le premier avis médical arrive plus tôt, même dans les territoires éloignés.",
    inspired: "La télémédecine, les médiateurs de santé et les cliniques mobiles.",
    collection: "permanente",
  },
  {
    year: 2034, title: "La bibliothèque des réparations", category: "insolite", categoryLabel: "Insolite",
    story: "Dans chaque quartier, on emprunte une clé, un mode d'emploi et parfois un voisin patient.",
    impact: "Des objets retrouvent une seconde vie et les savoir-faire circulent librement.",
    inspired: "Les repair cafés, les bibliothèques d'objets et les ateliers partagés.",
    collection: "permanente",
  },
  {
    year: 2036, title: "Un soleil à partager", category: "climat", categoryLabel: "Énergie",
    story: "Les immeubles échangent leur surplus solaire grâce à un réseau coopératif de quartier.",
    impact: "L'énergie locale devient plus lisible, plus sobre et mieux répartie.",
    inspired: "Les communautés d'énergie renouvelable et l'autoconsommation collective.",
    collection: "permanente",
  },
  {
    year: 2038, title: "L'oreille des étoiles", category: "espace", categoryLabel: "Espace",
    story: "Des antennes modestes, reliées entre elles, écoutent le ciel et partagent leurs données.",
    impact: "La recherche spatiale s'ouvre à des universités et des passionnés du monde entier.",
    inspired: "Les réseaux de radioastronomie et la science participative.",
    collection: "temporaire",
  },
  {
    year: 2041, title: "Le traducteur de silences", category: "technologie", categoryLabel: "Technologie",
    story: "Un assistant local aide chacun à exprimer une pensée dans sa langue, sans enregistrer sa voix.",
    impact: "La traduction devient un outil de rencontre qui respecte la vie privée et les nuances.",
    inspired: "Les communs linguistiques, la traduction automatique et le design éthique.",
    collection: "permanente",
  },
  {
    year: 2043, title: "La table sans bout", category: "société", categoryLabel: "Solidarité",
    story: "Une école, une cantine et un atelier de quartier partagent une même grande table ouverte.",
    impact: "Les repas, les apprentissages et les décisions locales se retrouvent autour d'un même lieu.",
    inspired: "Les tiers-lieux, les cuisines collectives et les universités populaires.",
    collection: "permanente",
  },
  {
    year: 2046, title: "La capsule des possibles", category: "santé", categoryLabel: "Santé",
    story: "Des voyageurs déposent au musée des fragments de futur avant que leur mémoire ne s'efface.",
    impact: "Le récit devient une invitation collective à transformer le présent.",
    inspired: "Les capsules temporelles, les archives vivantes et votre prochaine idée.",
    collection: "temporaire",
  },
];

const milestones = [
  [2006, "Le monde se relie", "Les premiers fils d'une conversation planétaire."],
  [2009, "L'idée devient mobile", "Les savoirs sortent des bureaux et voyagent."],
  [2012, "Un petit pas, ensemble", "La science citoyenne ouvre ses carnets."],
  [2015, "L'accord d'une génération", "Le climat entre dans notre horizon commun."],
  [2018, "Réparer plutôt que jeter", "Les gestes patients reprennent leur place."],
  [2021, "La solidarité en réseau", "Les voisins apprennent à veiller les uns sur les autres."],
  [2024, "L'énergie se partage", "Le soleil devient une affaire de quartier."],
  [2027, "L'école sans murs", "Apprendre devient un chemin à tout âge."],
  [2030, "L'ombre est un bien commun", "La ville fait place à la fraîcheur et au repos."],
  [2033, "Soigner au plus près", "Les outils de santé vont là où l'on en a besoin."],
  [2036, "Le vivant reprend place", "Nos villes recommencent à respirer."],
  [2039, "Les étoiles en partage", "Le ciel s'écoute à plusieurs voix."],
  [2042, "La langue nous rassemble", "La technologie apprend l'art de l'écoute."],
  [2046, "Le musée ouvre", "Nous rentrons avec une lumière à transmettre."],
];

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const root = document.documentElement;
root.classList.add("js");
const exhibitGrid = document.querySelector("#exhibit-grid");
const dialog = document.querySelector("#exhibit-dialog");
let guidedTourTimer = 0;
let tourIndex = 0;
let lastSubmission = 0;
let audioContext;
let ambientNodes = [];
let roomTimeline;

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function renderExhibits(filter = "toutes") {
  exhibitGrid.replaceChildren();
  const visible = exhibits.filter((exhibit) => {
    if (filter === "toutes") return true;
    if (filter === "permanente" || filter === "temporaire") return exhibit.collection === filter;
    return exhibit.category === filter;
  });
  visible.forEach((exhibit) => {
    const card = createElement("button", "exhibit-card");
    card.type = "button";
    card.setAttribute("aria-label", `${exhibit.title}, ${exhibit.year}. Ouvrir la fiche de l'œuvre.`);
    const top = createElement("span", "exhibit-card__top");
    top.append(createElement("span", "", String(exhibit.year)), createElement("span", "exhibit-card__type", exhibit.categoryLabel));
    const details = createElement("span");
    details.append(createElement("span", "exhibit-card__story", exhibit.story));
    const bottom = createElement("span", "exhibit-card__more");
    bottom.append(createElement("span", "", exhibit.collection === "permanente" ? "Collection permanente" : "Exposition temporaire"), createElement("span", "", "↗"));
    card.append(top, createElement("h3", "", exhibit.title), details, bottom);
    card.addEventListener("click", () => openExhibit(exhibit));
    exhibitGrid.append(card);
  });
  document.querySelectorAll(".filter-chip").forEach((button) => {
    const active = button.dataset.filter === filter;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  const filterLabel = filter === "toutes"
    ? "Toutes les œuvres"
    : filter === "permanente" || filter === "temporaire"
      ? filter === "permanente" ? "Collection permanente" : "Exposition temporaire"
      : `Salle ${filter}`;
  document.querySelector("#collection-status").textContent = `${filterLabel} · ${visible.length} œuvre${visible.length > 1 ? "s" : ""}`;
  if (visible.length === 0) exhibitGrid.append(createElement("p", "collection-note", "Aucune œuvre ne correspond à ce filtre."));
}

function openExhibit(exhibit) {
  document.querySelector("#dialog-category").textContent = `${exhibit.categoryLabel} · ${exhibit.collection === "permanente" ? "Collection permanente" : "Exposition temporaire"}`;
  document.querySelector("#dialog-year").textContent = String(exhibit.year);
  document.querySelector("#dialog-title").textContent = exhibit.title;
  document.querySelector("#dialog-story").textContent = exhibit.story;
  document.querySelector("#dialog-impact").textContent = exhibit.impact;
  document.querySelector("#dialog-inspired").textContent = exhibit.inspired;
  dialog.showModal();
}

function renderTimeline() {
  const timeline = document.querySelector("#timeline");
  milestones.forEach(([year, title, description]) => {
    const item = createElement("li", "timeline__item");
    item.append(createElement("span", "timeline__year", String(year)), createElement("h3", "", title), createElement("p", "", description));
    timeline.append(item);
  });
}

function observeReveals() {
  const elements = document.querySelectorAll(".reveal");
  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  elements.forEach((element) => observer.observe(element));
}

function updateRoomProgress(progress, rooms) {
  const timelineProgress = progress * (roomTimeline ? roomTimeline.duration() : rooms.length);
  const index = Math.min(rooms.length - 1, Math.floor(timelineProgress));
  const percent = Math.max(0, Math.min(100, progress * 100));
  const roomName = rooms[index].querySelector(".room__meta span:nth-child(2)").textContent;
  const counter = document.querySelector("#rooms-counter");
  counter.firstChild.nodeValue = `${String(index + 1).padStart(2, "0")} `;
  counter.querySelector("i").textContent = `/ ${String(rooms.length).padStart(2, "0")}`;
  document.querySelector("#rooms-current").textContent = roomName;
  const progressBar = document.querySelector(".rooms__progress");
  progressBar.setAttribute("aria-valuenow", String(index + 1));
  progressBar.setAttribute("aria-valuetext", `Salle ${index + 1} sur ${rooms.length} : ${roomName}`);
  document.querySelector("#rooms-progress-fill").style.transform = `scaleX(${percent / 100})`;
  rooms.forEach((room, roomIndex) => {
    room.inert = roomIndex !== index;
  });
}

function setupImmersiveRooms() {
  const shell = document.querySelector("#rooms");
  const stage = document.querySelector("#rooms-stage");
  const rooms = [...shell.querySelectorAll(".room")];
  if (reducedMotion.matches || !window.gsap || !window.ScrollTrigger || rooms.length === 0) return;

  window.gsap.registerPlugin(window.ScrollTrigger);
  shell.classList.add("rooms--immersive");
  window.gsap.set(rooms, {
    autoAlpha: 0,
    z: -900,
    scale: .58,
    rotateY: (index) => index % 2 === 0 ? -16 : 16,
    transformOrigin: "50% 50%",
  });
  const firstRoom = rooms[0];
  window.gsap.set(firstRoom, { autoAlpha: 1, z: -450, scale: .72, rotateY: -14 });
  window.gsap.set(firstRoom.querySelector(".room__meta"), { autoAlpha: 1, y: 25, z: -100 });
  window.gsap.set(firstRoom.querySelector(".room__copy"), { autoAlpha: 1, x: -90, y: 20, z: -120, rotateY: -8 });
  window.gsap.set(firstRoom.querySelector(".room__art"), { autoAlpha: 1, x: 110, y: 45, z: -300, scale: .5, rotateY: 26 });
  window.gsap.set(firstRoom.querySelector(".room__watermark"), { autoAlpha: .65, z: -220, scale: .76 });

  const timeline = window.gsap.timeline({
    scrollTrigger: {
      id: "museum-rooms",
      trigger: shell,
      start: "top top",
      end: () => `+=${Math.round(window.innerHeight * rooms.length)}`,
      pin: stage,
      pinSpacing: false,
      scrub: .8,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (trigger) => updateRoomProgress(trigger.progress, rooms),
      onRefresh: (trigger) => updateRoomProgress(trigger.progress, rooms),
    },
  });

  rooms.forEach((room, index) => {
    const meta = room.querySelector(".room__meta");
    const copy = room.querySelector(".room__copy");
    const art = room.querySelector(".room__art");
    const watermark = room.querySelector(".room__watermark");
    const copyDirection = index % 2 === 0 ? -1 : 1;
    const artDirection = -copyDirection;

    if (index === 0) {
      timeline.to(room,
        { autoAlpha: 1, z: 0, scale: 1, rotateY: 0, duration: .46, ease: "power2.out" },
        index,
      );
      timeline.to(meta, { autoAlpha: 1, y: 0, z: 0, duration: .3, ease: "power2.out" }, index + .08);
      timeline.to(copy, { autoAlpha: 1, x: 0, y: 0, z: 0, rotateY: 0, duration: .42, ease: "power3.out" }, index + .12);
      timeline.to(art, { autoAlpha: 1, x: 0, y: 0, z: 0, scale: 1, rotateY: 0, duration: .55, ease: "back.out(1.35)" }, index + .16);
      timeline.to(watermark, { autoAlpha: 1, z: 0, scale: 1, duration: .42, ease: "power2.out" }, index + .2);
    } else {
      timeline.fromTo(room,
        { autoAlpha: 0, z: -900, scale: .58, rotateY: copyDirection * 16 },
        { autoAlpha: 1, z: 0, scale: 1, rotateY: 0, duration: .46, ease: "power2.out" },
        index,
      );
      timeline.fromTo(meta,
        { autoAlpha: 0, y: 25, z: -100 },
        { autoAlpha: 1, y: 0, z: 0, duration: .3, ease: "power2.out" },
        index + .08,
      );
      timeline.fromTo(copy,
        { autoAlpha: 0, x: copyDirection * 90, y: 20, z: -120, rotateY: copyDirection * 8 },
        { autoAlpha: 1, x: 0, y: 0, z: 0, rotateY: 0, duration: .42, ease: "power3.out" },
        index + .12,
      );
      timeline.fromTo(art,
        { autoAlpha: 0, x: artDirection * 110, y: 45, z: -420, scale: .38, rotateY: artDirection * 26 },
        { autoAlpha: 1, x: 0, y: 0, z: 0, scale: 1, rotateY: 0, duration: .55, ease: "back.out(1.35)" },
        index + .16,
      );
      timeline.fromTo(watermark,
        { autoAlpha: 0, z: -220, scale: .76 },
        { autoAlpha: 1, z: 0, scale: 1, duration: .42, ease: "power2.out" },
        index + .2,
      );
    }

    if (index < rooms.length - 1) {
      timeline.to(room,
        { autoAlpha: 0, z: 520, scale: .82, rotateY: -copyDirection * 12, duration: .32, ease: "power1.in" },
        index + .78,
      );
    }
  });

  roomTimeline = timeline;
  updateRoomProgress(timeline.scrollTrigger.progress, rooms);
  window.addEventListener("load", () => window.ScrollTrigger.refresh(), { once: true });
  window.setTimeout(() => window.ScrollTrigger.refresh(), 250);
}

function disableImmersiveRooms() {
  if (roomTimeline) {
    roomTimeline.scrollTrigger?.kill(true);
    roomTimeline.kill();
    roomTimeline = undefined;
  }
  const shell = document.querySelector("#rooms");
  shell.classList.remove("rooms--immersive");
  shell.querySelectorAll(".room").forEach((room) => {
    room.inert = false;
    window.gsap?.set(room, { clearProps: "all" });
    window.gsap?.set(room.querySelectorAll(".room__meta, .room__copy, .room__art, .room__watermark"), { clearProps: "all" });
  });
  window.ScrollTrigger?.refresh();
}

function updateMemoryFade() {
  if (reducedMotion.matches) {
    root.style.setProperty("--fade", "0");
    return;
  }
  const start = document.querySelector("#rooms").getBoundingClientRect().top + window.scrollY;
  const end = document.querySelector("#fin").getBoundingClientRect().top + window.scrollY;
  const progress = Math.max(0, Math.min(1, (window.scrollY + window.innerHeight * .55 - start) / Math.max(1, end - start)));
  root.style.setProperty("--fade", progress.toFixed(3));
}

function scrollToRoom(index) {
  const rooms = [...document.querySelectorAll(".room")];
  if (index >= rooms.length) {
    stopGuidedTour("La visite guidée est terminée. Prenez le temps de rêver.");
    return;
  }
  const shellTop = document.querySelector("#rooms").getBoundingClientRect().top + window.scrollY;
  if (!roomTimeline) {
    rooms[index].scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "start" });
    return;
  }
  const stageOffset = index * rooms.length / roomTimeline.duration();
  window.scrollTo({
    top: shellTop + stageOffset * window.innerHeight,
    behavior: reducedMotion.matches ? "auto" : "smooth",
  });
}

function stopGuidedTour(message = "Visite guidée interrompue. Vous êtes libre d'explorer.") {
  window.clearInterval(guidedTourTimer);
  guidedTourTimer = 0;
  const toggle = document.querySelector("#tour-toggle");
  toggle.setAttribute("aria-pressed", "false");
  document.querySelector("#tour-toggle-label").textContent = "Lancer la visite guidée";
  document.querySelector("#tour-status").textContent = message;
}

function startGuidedTour() {
  if (guidedTourTimer) {
    stopGuidedTour();
    return;
  }
  tourIndex = 0;
  document.querySelector("#tour-toggle").setAttribute("aria-pressed", "true");
  document.querySelector("#tour-toggle-label").textContent = "Arrêter la visite guidée";
  document.querySelector("#tour-status").textContent = "La visite commence. Faites défiler ou appuyez sur une touche pour reprendre la main.";
  scrollToRoom(tourIndex);
  tourIndex += 1;
  guidedTourTimer = window.setInterval(() => {
    scrollToRoom(tourIndex);
    tourIndex += 1;
  }, 6500);
}

function toggleMenu() {
  const toggle = document.querySelector("#menu-toggle");
  const menu = document.querySelector("#mobile-menu");
  const open = toggle.getAttribute("aria-expanded") !== "true";
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  menu.hidden = !open;
}

function startAmbientSound() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    document.querySelector("#tour-status").textContent = "L'ambiance sonore n'est pas prise en charge par ce navigateur.";
    return false;
  }
  audioContext = new AudioContextClass();
  const gain = audioContext.createGain();
  gain.gain.value = 0.018;
  gain.connect(audioContext.destination);
  const low = audioContext.createOscillator();
  const high = audioContext.createOscillator();
  const lowGain = audioContext.createGain();
  const highGain = audioContext.createGain();
  low.type = "sine";
  low.frequency.value = 110;
  high.type = "sine";
  high.frequency.value = 164.81;
  lowGain.gain.value = .65;
  highGain.gain.value = .2;
  low.connect(lowGain).connect(gain);
  high.connect(highGain).connect(gain);
  low.start();
  high.start();
  ambientNodes = [low, high];
  return true;
}

function stopAmbientSound() {
  ambientNodes.forEach((node) => node.stop());
  ambientNodes = [];
  if (audioContext) {
    audioContext.close();
    audioContext = undefined;
  }
}

function addContribution(title, story) {
  const card = createElement("article", "exhibit-card exhibit-card--personal");
  const top = createElement("span", "exhibit-card__top");
  top.append(createElement("span", "", "Votre idée · cette visite"), createElement("span", "exhibit-card__type", "À venir"));
  card.append(top, createElement("h3", "", title), createElement("p", "exhibit-card__story", story));
  const note = createElement("span", "exhibit-card__more", "Affichée uniquement dans cette page");
  card.append(note);
  exhibitGrid.prepend(card);
}

document.querySelectorAll(".filter-chip").forEach((button) => {
  button.addEventListener("click", () => renderExhibits(button.dataset.filter));
});
document.querySelectorAll(".room-link").forEach((link) => {
  link.addEventListener("click", () => {
    const category = link.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach((button) => {
      button.classList.remove("is-active");
      button.setAttribute("aria-pressed", "false");
    });
    renderExhibits(category);
    document.querySelector("#collection-title").scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "start" });
  });
});
document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
document.querySelector("#tour-toggle").addEventListener("click", startGuidedTour);
document.querySelector("#menu-toggle").addEventListener("click", toggleMenu);
document.querySelectorAll("#mobile-menu a").forEach((link) => link.addEventListener("click", () => {
  document.querySelector("#mobile-menu").hidden = true;
  document.querySelector("#menu-toggle").setAttribute("aria-expanded", "false");
  document.querySelector("#menu-toggle").setAttribute("aria-label", "Ouvrir le menu");
}));
document.querySelector("#sound-toggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const active = button.getAttribute("aria-pressed") === "true";
  if (active) {
    stopAmbientSound();
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-label", "Activer l'ambiance sonore");
    button.querySelector(".sound-toggle__label").textContent = "Son off";
  } else if (startAmbientSound()) {
    button.setAttribute("aria-pressed", "true");
    button.setAttribute("aria-label", "Désactiver l'ambiance sonore");
    button.querySelector(".sound-toggle__label").textContent = "Son on";
  }
});
document.querySelector("#achievement-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const status = document.querySelector("#form-status");
  const now = Date.now();
  if (now - lastSubmission < 10000) {
    status.classList.add("is-error");
    status.textContent = "Une idée vient d'être déposée. Attendez quelques secondes avant d'en ajouter une autre.";
    return;
  }
  const form = event.currentTarget;
  const formData = new FormData(form);
  const title = String(formData.get("title") || "").trim();
  const story = String(formData.get("story") || "").trim();
  if (!title || !story || !formData.get("consent")) {
    status.classList.add("is-error");
    status.textContent = "Complétez les deux champs et donnez votre accord pour déposer l'idée.";
    return;
  }
  lastSubmission = now;
  addContribution(title, story);
  form.reset();
  status.classList.remove("is-error");
  status.textContent = "Votre idée est visible dans cette page. Elle n'a pas été envoyée ni sauvegardée.";
});
document.addEventListener("wheel", () => {
  if (guidedTourTimer) stopGuidedTour();
}, { passive: true });
document.addEventListener("touchstart", () => {
  if (guidedTourTimer) stopGuidedTour();
}, { passive: true });
document.addEventListener("keydown", (event) => {
  if (guidedTourTimer && !["Tab", "Shift"].includes(event.key)) stopGuidedTour();
});
window.addEventListener("scroll", () => {
  window.requestAnimationFrame(updateMemoryFade);
}, { passive: true });
reducedMotion.addEventListener?.("change", updateMemoryFade);
reducedMotion.addEventListener?.("change", (event) => {
  if (event.matches) disableImmersiveRooms();
  else setupImmersiveRooms();
});
document.querySelector("#hero-object").addEventListener("pointermove", (event) => {
  if (reducedMotion.matches || event.pointerType !== "mouse") return;
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - .5;
  const y = (event.clientY - bounds.top) / bounds.height - .5;
  event.currentTarget.style.transform = `rotateX(${8 - y * 12}deg) rotateY(${-12 + x * 15}deg)`;
});
document.querySelector("#hero-object").addEventListener("pointerleave", (event) => {
  event.currentTarget.style.removeProperty("transform");
});
window.addEventListener("load", () => {
  window.ScrollTrigger?.refresh();
  window.setTimeout(() => document.querySelector("#preloader").remove(), 1700);
});

renderExhibits();
renderTimeline();
observeReveals();
setupImmersiveRooms();
updateMemoryFade();
