(async function () {
  const $ = (id) => document.getElementById(id);

  // ── Clock, date, moon ──
  function tick() {
    const now = new Date();
    $("clock").textContent = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    $("date").textContent = now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
  }
  tick();
  setInterval(tick, 10000);
  const moon = PO.moonPhase();
  $("moon").textContent = moon.icon + " " + moon.name;

  // ── Footer links ──
  $("fHome").href = poLink("home");
  $("fOracle").href = poLink("oracle");

  // ── Card of the day ──
  const today = PO.todayKey();
  const { card, reversed } = await PO.cardOfDay();
  const { revealedOn } = await PO.store.get(["revealedOn"]);

  $("cNum").textContent = card.n;
  $("cSym").textContent = card.sym;
  $("cName").textContent = card.name;
  $("cOrient").textContent = reversed ? "Reversed" : "";
  if (reversed) document.querySelector(".front").classList.add("reversed");

  function showReading() {
    $("card").classList.add("flipped");
    $("card").setAttribute("aria-label", "Your card of the day: " + card.name + (reversed ? ", reversed" : ""));
    $("cardHint").textContent = "A new card arrives tomorrow.";
    $("rTitle").textContent = card.name + (reversed ? " (Reversed)" : "");
    $("rKeys").textContent = card.keys.join(" · ");
    $("rText").textContent = reversed ? card.rev : card.up;
    $("rQ").textContent = card.q;
    $("rLink").href = poLink("tarot");
    $("reading").hidden = false;
  }

  if (revealedOn === today) {
    $("card").style.transition = "none";
    showReading();
  }

  $("card").addEventListener("click", async () => {
    if ($("card").classList.contains("flipped")) return;
    showReading();
    await PO.store.set({ revealedOn: today });
  });

  // ── Horoscope ──
  const horoEl = $("horo");

  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") node.className = v;
      else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v);
    }
    for (const c of children) node.append(c);
    return node;
  }

  function renderPicker() {
    horoEl.replaceChildren(
      el("h2", {}, "Your daily horoscope"),
      el("p", { class: "sub" }, "Choose your sign to see today's reading here and in the toolbar."),
      el("div", { class: "signs" }, ...SIGNS.map((s) =>
        el("button", { class: "sign", type: "button", title: s.dates, onclick: () => chooseSign(s.id) },
          el("span", { class: "g" }, s.glyph), s.name)))
    );
  }

  function renderHoroscope(sign) {
    const h = PO.horoscope(sign);
    horoEl.replaceChildren(
      el("div", { class: "horo-head" },
        el("div", { class: "glyph" }, sign.glyph),
        el("div", {},
          el("h2", {}, sign.name + " today"),
          el("p", { class: "sub" }, sign.dates))),
      el("div", { class: "theme" }, "Theme: " + h.theme),
      el("p", {}, h.text),
      el("p", {}, el("strong", {}, "Today's nudge: "), h.advice),
      el("div", { class: "meta" },
        el("span", { class: "chip" }, el("b", {}, "Focus "), h.area),
        el("span", { class: "chip" }, el("b", {}, "Colour "), h.color),
        el("span", { class: "chip" }, el("b", {}, "Number "), String(h.number))),
      el("div", { class: "row" },
        el("a", { class: "cta", href: poLink("zodiac"), target: "_blank", rel: "noopener" },
          "Check your " + sign.name + " compatibility →"),
        el("button", { class: "linkbtn", type: "button", onclick: renderPicker }, "Change sign"))
    );
  }

  async function chooseSign(id) {
    await PO.store.set({ sign: id });
    renderHoroscope(PO.signById(id));
  }

  const { sign } = await PO.store.get(["sign"]);
  const s = sign && PO.signById(sign);
  if (s) renderHoroscope(s); else renderPicker();
})();
