const currencyEl = document.getElementById("currency");
const crateCountEl = document.getElementById("crate-count");
const crateSelect = document.getElementById("crate-select");
const buyCrateBtn = document.getElementById("buy-crate");
const openCrateBtn = document.getElementById("open-crate");
const revealCard = document.getElementById("reveal-card");
const revealName = document.getElementById("reveal-name");
const revealRarity = document.getElementById("reveal-rarity");
const revealSkin = document.getElementById("reveal-skin");
const revealDetail = document.getElementById("reveal-detail");
const particleLayer = document.getElementById("particle-layer");
const dropRateList = document.getElementById("drop-rate-list");
const inventoryGrid = document.getElementById("inventory-grid");
const prevPageBtn = document.getElementById("prev-page");
const nextPageBtn = document.getElementById("next-page");
const pageIndicator = document.getElementById("page-indicator");
const crateStage = document.getElementById("crate-stage");
const streakCount = document.getElementById("streak-count");
const streakFill = document.getElementById("streak-fill");
const toastLayer = document.getElementById("toast-layer");

const rarityOrder = ["Common", "Uncommon", "Rare", "Epic", "Legendary"];
const rarityColors = {
  Common: "var(--common)",
  Uncommon: "var(--uncommon)",
  Rare: "var(--rare)",
  Epic: "var(--epic)",
  Legendary: "var(--legendary)",
};

const rarityGlowClasses = {
  Common: "glow-common",
  Uncommon: "glow-uncommon",
  Rare: "glow-rare",
  Epic: "glow-epic",
  Legendary: "glow-legendary",
};

const raritySellValue = {
  Common: 10,
  Uncommon: 20,
  Rare: 45,
  Epic: 90,
  Legendary: 180,
};

const crateCatalog = [
  {
    id: "aurora",
    name: "Aurora Pulse",
    price: 120,
    dropRates: {
      Common: 48,
      Uncommon: 28,
      Rare: 14,
      Epic: 8,
      Legendary: 2,
    },
    skins: {
      Common: [
        { name: "Polar Mist", style: "Soft frost gradient" },
        { name: "Circuit Drift", style: "Digital mesh matte" },
        { name: "Glacier Bloom", style: "Icy fractal" },
        { name: "Static Dune", style: "Muted sand lines" },
      ],
      Uncommon: [
        { name: "Blue Voltage", style: "Electric edge" },
        { name: "Tide Runner", style: "Wave ripple" },
        { name: "Skyline Prism", style: "Prismatic glow" },
      ],
      Rare: [
        { name: "Lumen Drift", style: "Neon shock" },
        { name: "Ultraviolet Echo", style: "Deep violet sheen" },
      ],
      Epic: [
        { name: "Nova Spiral", style: "Spiral energy core" },
        { name: "Pulse Halo", style: "Radiant ring glow" },
      ],
      Legendary: [
        { name: "Celestial Crown", style: "Gold aurora shimmer" },
      ],
    },
  },
  {
    id: "ember",
    name: "Ember Forge",
    price: 150,
    dropRates: {
      Common: 44,
      Uncommon: 30,
      Rare: 16,
      Epic: 8,
      Legendary: 2,
    },
    skins: {
      Common: [
        { name: "Carbon Ember", style: "Charcoal sparks" },
        { name: "Ashveil", style: "Smoky gradient" },
        { name: "Heatline", style: "Subtle lava lines" },
        { name: "Molten Drift", style: "Magma pulse" },
      ],
      Uncommon: [
        { name: "Blaze Weave", style: "Hot woven glow" },
        { name: "Saffron Flare", style: "Warm radiant tint" },
        { name: "Kindle Burst", style: "Ember sparkle" },
      ],
      Rare: [
        { name: "Crimson Reactor", style: "Core heat bloom" },
        { name: "Sunforge", style: "Radiant forge flare" },
      ],
      Epic: [
        { name: "Phoenix Runic", style: "Runic fire pulse" },
        { name: "Solar Rift", style: "Solar cracks" },
      ],
      Legendary: [
        { name: "Imperial Inferno", style: "Golden fire storm" },
      ],
    },
  },
  {
    id: "neon",
    name: "Neon Circuit",
    price: 130,
    dropRates: {
      Common: 50,
      Uncommon: 26,
      Rare: 14,
      Epic: 8,
      Legendary: 2,
    },
    skins: {
      Common: [
        { name: "Gridline", style: "Structured neon grid" },
        { name: "Wavelength", style: "Synced signal" },
        { name: "Soft Synth", style: "Ambient glow" },
        { name: "Flux Wire", style: "Fiber optic" },
      ],
      Uncommon: [
        { name: "Holo Track", style: "Holographic track" },
        { name: "Pulse Trace", style: "Flicker trace" },
        { name: "Signal Bloom", style: "Bloomed neon" },
      ],
      Rare: [
        { name: "Spectrum Rift", style: "Prism flare" },
        { name: "Vibe Engine", style: "Rhythmic glow" },
      ],
      Epic: [
        { name: "Nightwave", style: "Deep neon pulse" },
        { name: "Synapse Nova", style: "Neural spark" },
      ],
      Legendary: [
        { name: "Quantum Mirage", style: "Gold neon prism" },
      ],
    },
  },
];

const state = {
  currency: 900,
  crates: {
    aurora: 2,
    ember: 1,
    neon: 1,
  },
  inventory: [],
  page: 0,
  isOpening: false,
  streak: 0,
};

const pageSize = 12;

const audioContext = new (window.AudioContext || window.webkitAudioContext)();

const playTone = ({
  type = "sine",
  startFreq = 440,
  endFreq = 440,
  duration = 0.3,
  volume = 0.25,
  slide = false,
}) => {
  if (audioContext.state === "suspended") {
    audioContext.resume();
  }
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(startFreq, audioContext.currentTime);
  if (slide) {
    oscillator.frequency.exponentialRampToValueAtTime(
      endFreq,
      audioContext.currentTime + duration
    );
  }
  gain.gain.setValueAtTime(volume, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
  oscillator.connect(gain).connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration);
};

const raritySoundProfiles = {
  Common: { type: "triangle", startFreq: 320, endFreq: 180, duration: 0.25, volume: 0.18 },
  Uncommon: { type: "triangle", startFreq: 420, endFreq: 260, duration: 0.28, volume: 0.2 },
  Rare: { type: "square", startFreq: 520, endFreq: 320, duration: 0.32, volume: 0.22 },
  Epic: { type: "square", startFreq: 680, endFreq: 360, duration: 0.36, volume: 0.24 },
  Legendary: { type: "sawtooth", startFreq: 820, endFreq: 420, duration: 0.4, volume: 0.28 },
};

const updateStats = () => {
  const crateType = crateSelect.value;
  currencyEl.textContent = state.currency;
  crateCountEl.textContent = state.crates[crateType] ?? 0;
  openCrateBtn.disabled = state.isOpening || (state.crates[crateType] ?? 0) <= 0;
  updateCrateOptions();
  updateStreak();
};

const buildCrateOptions = () => {
  crateSelect.innerHTML = "";
  crateCatalog.forEach((crate) => {
    const option = document.createElement("option");
    option.value = crate.id;
    option.textContent = crate.name;
    crateSelect.appendChild(option);
  });
  updateCrateOptions();
};

const updateCrateOptions = () => {
  crateCatalog.forEach((crate, index) => {
    const owned = state.crates[crate.id] ?? 0;
    const option = crateSelect.options[index];
    if (option) {
      option.textContent = `${crate.name} — ${crate.price} credits (Owned: ${owned})`;
    }
  });
};

const renderDropRates = () => {
  const crate = getSelectedCrate();
  dropRateList.innerHTML = "";
  Object.entries(crate.dropRates).forEach(([rarity, percent]) => {
    const item = document.createElement("div");
    item.className = "rate-item";
    item.innerHTML = `<span>${rarity}</span><span style="color:${rarityColors[rarity]}">${percent}%</span>`;
    dropRateList.appendChild(item);
  });
};

const getSelectedCrate = () => crateCatalog.find((crate) => crate.id === crateSelect.value);

const weightedRandomRarity = (dropRates) => {
  const total = Object.values(dropRates).reduce((sum, value) => sum + value, 0);
  let roll = Math.random() * total;
  for (const [rarity, value] of Object.entries(dropRates)) {
    roll -= value;
    if (roll <= 0) {
      return rarity;
    }
  }
  return "Common";
};

const pickSkin = (crate, rarity) => {
  const pool = crate.skins[rarity];
  return pool[Math.floor(Math.random() * pool.length)];
};

const updateRevealCard = (item) => {
  revealName.textContent = item.name;
  revealRarity.textContent = item.rarity;
  revealRarity.style.background = rarityColors[item.rarity];
  revealRarity.style.color = "#0b0e14";
  revealSkin.textContent = item.style;
  revealSkin.style.background = `linear-gradient(135deg, ${rarityColors[item.rarity]}33, rgba(14, 20, 34, 0.8))`;
  revealDetail.textContent = `Theme: ${item.crateName}`;
  revealCard.className = `reveal-card ${rarityGlowClasses[item.rarity]}`;
};

const createParticles = (rarity) => {
  particleLayer.innerHTML = "";
  const color = rarityColors[rarity];
  for (let i = 0; i < 24; i += 1) {
    const particle = document.createElement("div");
    particle.className = "particle";
    const angle = Math.random() * Math.PI * 2;
    const radius = 80 + Math.random() * 80;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    particle.style.setProperty("--x", `${x}px`);
    particle.style.setProperty("--y", `${y}px`);
    particle.style.background = color;
    particle.style.left = "50%";
    particle.style.top = "50%";
    particle.style.animationDelay = `${Math.random() * 0.2}s`;
    particleLayer.appendChild(particle);
  }
};

const renderInventory = () => {
  inventoryGrid.innerHTML = "";
  const start = state.page * pageSize;
  const pageItems = state.inventory.slice(start, start + pageSize);
  pageItems.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = `inventory-card ${rarityGlowClasses[item.rarity]}`;
    card.innerHTML = `
      <div class="inventory-skin" style="background: linear-gradient(135deg, ${rarityColors[item.rarity]}55, rgba(12, 18, 30, 0.9));">
        ${item.name}
      </div>
      <div class="inventory-meta">
        <span>${item.rarity}</span>
        <span>${item.crateName}</span>
      </div>
      <button class="sell-btn" data-index="${start + index}">
        Sell +${raritySellValue[item.rarity]}
      </button>
    `;
    inventoryGrid.appendChild(card);
  });
  pageIndicator.textContent = `Page ${state.page + 1}`;
};

const updateStreak = () => {
  const progress = (state.streak % 5) / 5;
  streakFill.style.width = `${progress * 100}%`;
  streakCount.textContent = `${state.streak % 5}/5`;
};

const addToast = (message, highlight) => {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = highlight ? `${message} <strong>${highlight}</strong>` : message;
  toastLayer.appendChild(toast);
  setTimeout(() => toast.remove(), 2800);
};

const openCrate = async () => {
  const crate = getSelectedCrate();
  if (state.isOpening || (state.crates[crate.id] ?? 0) <= 0) {
    addToast("You need a crate to open.", "Buy one");
    return;
  }
  state.isOpening = true;
  openCrateBtn.disabled = true;
  buyCrateBtn.disabled = true;
  crateSelect.disabled = true;

  state.crates[crate.id] -= 1;
  updateStats();

  playTone({ type: "square", startFreq: 220, endFreq: 420, duration: 0.35, volume: 0.22, slide: true });
  crateStage.classList.add("screen-shake");

  const suspensePool = [];
  rarityOrder.forEach((rarity) => {
    crate.skins[rarity].forEach((skin) => {
      suspensePool.push({ ...skin, rarity, crateName: crate.name });
    });
  });

  let suspenseIndex = 0;
  const suspenseDuration = 1600;
  const stepTime = 90;

  await new Promise((resolve) => {
    const interval = setInterval(() => {
      const item = suspensePool[suspenseIndex % suspensePool.length];
      updateRevealCard(item);
      revealCard.classList.add("slow-motion");
      suspenseIndex += 1;
    }, stepTime);

    setTimeout(() => {
      clearInterval(interval);
      resolve();
    }, suspenseDuration);
  });

  revealCard.classList.remove("slow-motion");
  await new Promise((resolve) => setTimeout(resolve, 250));

  const rarity = weightedRandomRarity(crate.dropRates);
  const skin = pickSkin(crate, rarity);
  const finalItem = {
    ...skin,
    rarity,
    crateName: crate.name,
    id: `${crate.id}-${Date.now()}`,
  };

  updateRevealCard(finalItem);
  createParticles(rarity);
  playTone({ ...raritySoundProfiles[rarity], slide: true });

  if (rarity === "Legendary" || rarity === "Epic") {
    crateStage.classList.add("screen-shake");
  }

  state.inventory.unshift(finalItem);
  state.page = 0;
  state.streak += 1;
  if (state.streak % 5 === 0) {
    state.currency += 75;
    addToast("Streak bonus!", "+75 credits");
    playTone({ type: "triangle", startFreq: 640, endFreq: 840, duration: 0.3, volume: 0.22, slide: true });
  }
  renderInventory();
  updateStats();

  setTimeout(() => {
    crateStage.classList.remove("screen-shake");
    state.isOpening = false;
    openCrateBtn.disabled = false;
    buyCrateBtn.disabled = false;
    crateSelect.disabled = false;
    updateStats();
  }, 700);
};

const buyCrate = () => {
  const crate = getSelectedCrate();
  if (state.currency < crate.price) {
    playTone({ type: "triangle", startFreq: 180, endFreq: 120, duration: 0.2, volume: 0.2, slide: true });
    addToast("Not enough credits.", `${crate.price} required`);
    return;
  }
  state.currency -= crate.price;
  state.crates[crate.id] = (state.crates[crate.id] ?? 0) + 1;
  updateStats();
  playTone({ type: "triangle", startFreq: 520, endFreq: 720, duration: 0.25, volume: 0.2, slide: true });
  addToast("Crate acquired!", `+1 ${crate.name}`);
};

const sellItem = (index) => {
  const item = state.inventory[index];
  if (!item) return;
  state.inventory.splice(index, 1);
  state.currency += raritySellValue[item.rarity];
  updateStats();
  renderInventory();
  playTone({ type: "sine", startFreq: 260, endFreq: 420, duration: 0.22, volume: 0.18, slide: true });
  addToast("Skin sold", `+${raritySellValue[item.rarity]} credits`);
};

const changePage = (direction) => {
  const maxPage = Math.max(0, Math.ceil(state.inventory.length / pageSize) - 1);
  state.page = Math.min(Math.max(state.page + direction, 0), maxPage);
  renderInventory();
};

inventoryGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".sell-btn");
  if (!button) return;
  const index = Number(button.dataset.index);
  sellItem(index);
});

prevPageBtn.addEventListener("click", () => changePage(-1));
nextPageBtn.addEventListener("click", () => changePage(1));

crateSelect.addEventListener("change", () => {
  renderDropRates();
  updateStats();
});

openCrateBtn.addEventListener("click", () => {
  playTone({ type: "square", startFreq: 240, endFreq: 320, duration: 0.16, volume: 0.18, slide: true });
  openCrate();
});
buyCrateBtn.addEventListener("click", () => {
  playTone({ type: "triangle", startFreq: 360, endFreq: 520, duration: 0.18, volume: 0.18, slide: true });
  buyCrate();
});

buildCrateOptions();
renderDropRates();
updateStats();
renderInventory();
