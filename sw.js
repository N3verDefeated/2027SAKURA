// 春櫻漫旅 2027 — Service Worker (v4 全實景照片 100% 離線快取)
const CACHE_NAME = "sakura-roadtrip-2027-v7";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./styles.css",
  "./data.js",
  "./illustrations.js",
  "./app.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./images/d1_pokemon.jpg",
  "./images/d1_river_sakura.jpg",
  "./images/d1_tsuruma.jpg",
  "./images/d2_enakyo.jpg",
  "./images/d2_kozenji.jpg",
  "./images/d2_meijitei.jpg",
  "./images/d2_rokudo.jpg",
  "./images/d2_takato.jpg",
  "./images/d3_garyuzakura.jpg",
  "./images/d3_takayama.jpg",
  "./images/d4_matsukawa_night.jpg",
  "./images/d4_shirakawago.jpg",
  "./images/d4_starbucks.jpg",
  "./images/d5_funagawa.jpg",
  "./images/d5_takada.jpg",
  "./images/d6_doraemon.jpg",
  "./images/d6_kenrokuen.jpg",
  "./images/d6_pokemon.jpg",
  "./images/d6_takaoka_park.jpg",
  "./images/d7_airport_ebi.jpg",
  "./images/d7_airport_flight.jpg",
  "./images/d7_gujo.jpg",
  "./images/d7_matsukawa_boat.jpg",
  "./images/d7_monet.jpg",
  "./images/d7_usuzumi.jpg",
  "./images/hero_funagawa.jpg",
  "./images/hotel_fushimi.jpg",
  "./images/hotel_ina.jpg",
  "./images/hotel_suimeikan.jpg",
  "./images/hotel_suimeikan_award.jpg",
  "./images/hotel_wakyu.jpg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(resp => {
        if (!resp || resp.status !== 200 || resp.type !== "basic") return resp;
        const copy = resp.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        return resp;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
