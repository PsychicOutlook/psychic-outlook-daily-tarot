// Shared helpers: storage, seeded randomness, daily card, horoscope, moon phase.
const PO = (() => {
  const hasChrome = typeof chrome !== "undefined" && chrome.storage && chrome.storage.local;

  const store = {
    async get(keys) {
      if (hasChrome) return chrome.storage.local.get(keys);
      const out = {};
      for (const k of keys) {
        const v = localStorage.getItem("po_" + k);
        if (v !== null) out[k] = JSON.parse(v);
      }
      return out;
    },
    async set(obj) {
      if (hasChrome) return chrome.storage.local.set(obj);
      for (const [k, v] of Object.entries(obj)) localStorage.setItem("po_" + k, JSON.stringify(v));
    }
  };

  function todayKey(d = new Date()) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  function rng(seed) {
    let s = hash(seed);
    return () => {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const pick = (r, arr) => arr[Math.floor(r() * arr.length)];

  async function installId() {
    const { installId } = await store.get(["installId"]);
    if (installId) return installId;
    const id = Math.random().toString(36).slice(2) + Date.now().toString(36);
    await store.set({ installId: id });
    return id;
  }

  // Each user gets their own card per day, stable for the whole day.
  async function cardOfDay() {
    const id = await installId();
    const r = rng(id + "|" + todayKey());
    const card = pick(r, TAROT);
    const reversed = r() < 0.3;
    return { card, reversed };
  }

  // Everyone with the same sign gets the same horoscope on a given day.
  function horoscope(sign) {
    const r = rng(sign.id + "|" + todayKey());
    const areaName = pick(r, Object.keys(HORO.areas));
    return {
      theme: pick(r, HORO.themes),
      text: [pick(r, HORO.openers), HORO.element[sign.el], pick(r, HORO.areas[areaName])].join(" "),
      area: areaName,
      advice: pick(r, HORO.advice),
      color: pick(r, HORO.colors),
      number: 1 + Math.floor(r() * 99)
    };
  }

  function moonPhase(date = new Date()) {
    const synodic = 29.530588853;
    const ref = Date.UTC(2000, 0, 6, 18, 14); // known new moon
    const days = (date.getTime() - ref) / 86400000;
    const age = ((days % synodic) + synodic) % synodic;
    const idx = Math.round((age / synodic) * 8) % 8;
    const names = ["New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous",
      "Full Moon", "Waning Gibbous", "Last Quarter", "Waning Crescent"];
    const icons = ["🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘"];
    return { name: names[idx], icon: icons[idx] };
  }

  const signById = (id) => SIGNS.find((s) => s.id === id);

  return { store, todayKey, cardOfDay, horoscope, moonPhase, signById, hasChrome };
})();
