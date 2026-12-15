(async function () {
  const $ = (id) => document.getElementById(id);
  const select = $("sign");
  const horo = $("horo");

  $("lZodiac").href = poLink("zodiac");
  $("lHome").href = poLink("home");

  const placeholder = new Option("Choose your sign", "");
  select.append(placeholder, ...SIGNS.map((s) => new Option(s.glyph + "  " + s.name, s.id)));

  function render(signId) {
    const sign = signId && PO.signById(signId);
    if (!sign) {
      horo.innerHTML = "";
      const p = document.createElement("p");
      p.className = "empty";
      p.textContent = "Pick your zodiac sign above to see today's horoscope.";
      horo.append(p);
      return;
    }
    const h = PO.horoscope(sign);
    horo.innerHTML = "";

    const title = document.createElement("h1");
    const g = document.createElement("span");
    g.className = "g"; g.textContent = sign.glyph;
    title.append(g, sign.name + " today");

    const theme = document.createElement("div");
    theme.className = "theme"; theme.textContent = "Theme: " + h.theme;

    const p1 = document.createElement("p"); p1.textContent = h.text;
    const p2 = document.createElement("p");
    const b = document.createElement("strong"); b.textContent = "Today's nudge: ";
    p2.append(b, h.advice);

    const chips = document.createElement("div");
    chips.className = "chips";
    for (const [k, v] of [["Focus", h.area], ["Colour", h.color], ["Number", String(h.number)]]) {
      const c = document.createElement("span");
      c.className = "chip";
      const kb = document.createElement("b"); kb.textContent = k + " ";
      c.append(kb, v);
      chips.append(c);
    }
    horo.append(title, theme, p1, p2, chips);
  }

  const { sign, revealedOn } = await PO.store.get(["sign", "revealedOn"]);
  if (sign) select.value = sign;
  render(sign);

  select.addEventListener("change", async () => {
    await PO.store.set({ sign: select.value || null });
    render(select.value);
  });

  // Card of the day status
  if (revealedOn === PO.todayKey()) {
    const { card, reversed } = await PO.cardOfDay();
    $("miniSym").textContent = card.sym;
    $("miniSym").classList.add("open");
    $("cardText").textContent = card.name + (reversed ? " (Reversed)" : "");
  } else {
    $("cardText").textContent = "Waiting to be revealed";
  }

  $("openTab").addEventListener("click", () => {
    if (PO.hasChrome && chrome.tabs) chrome.tabs.create({});
    else window.open("newtab.html", "_blank");
    window.close();
  });
})();
