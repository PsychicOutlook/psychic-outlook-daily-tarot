// Links back to psychicoutlook.com. If you later add per-card or per-sign
// pages, change the paths here (e.g. tarot: "/tarot/" + slug).
const PO_CONFIG = {
  siteName: "Psychic Outlook",
  siteUrl: "https://psychicoutlook.com",
  links: {
    home: "/",
    tarot: "/love-tarot-reading/",
    zodiac: "/zodiac-compatibility/",
    oracle: "/magic-8-ball-online/"
  },
  utm: "utm_source=chrome_extension&utm_medium=extension&utm_campaign=daily_tarot_horoscope"
};

function poLink(key) {
  const path = PO_CONFIG.links[key] || "/";
  return PO_CONFIG.siteUrl + path + "?" + PO_CONFIG.utm;
}
