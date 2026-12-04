const legacyRoutes = {
  "start": "index.html#start",
  "institut": "der-rat.html#institut",
  "organisation": "der-rat.html#organisation",
  "forschung": "forschung.html#forschung",
  "programme": "forschung.html#programme",
  "normung": "normung.html#normung",
  "regelwerk": "normung.html#regelwerk",
  "publikationen": "publikationen.html#publikationen",
  "glossar": "publikationen.html#glossar",
  "leitung": "ratsleitung.html#leitung",
  "praesident": "praesident.html#praesident",
  "presse": "aktuelles.html#presse",
  "suche": "suche.html#suche",
  "anwendung": "fachanwendung.html#anwendung",
  "kontakt": "kontakt.html#kontakt",
  "impressum": "impressum.html#impressum"
};
const section = location.hash.slice(1);
if (section !== "start" && Object.hasOwn(legacyRoutes, section)) {
  location.replace(legacyRoutes[section]);
}
