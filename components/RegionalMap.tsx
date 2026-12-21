"use client";

type Lang = "tn" | "en" | "fr" | "ar";

const cities = [
  ["Tunis","تونس",36.8065,10.1815],["Ariana","أريانة",36.8625,10.1956],["Ben Arous","بن عروس",36.7531,10.2189],["Manouba","منوبة",36.808,10.0972],
  ["Nabeul","نابل",36.4513,10.7357],["Zaghouan","زغوان",36.4029,10.1429],["Bizerte","بنزرت",37.2744,9.8739],["Béja","باجة",36.7256,9.1817],
  ["Jendouba","جندوبة",36.5011,8.7802],["Le Kef","الكاف",36.1742,8.7049],["Siliana","سليانة",36.08497,9.37082],["Kairouan","القيروان",35.6781,10.0963],
  ["Kasserine","القصرين",35.1676,8.8365],["Sidi Bouzid","سيدي بوزيد",35.0382,9.4849],["Sousse","سوسة",35.8256,10.63699],["Monastir","المنستير",35.7643,10.8113],
  ["Mahdia","المهدية",35.5047,11.0622],["Sfax","صفاقس",34.7406,10.7603],["Gafsa","قفصة",34.425,8.7842],["Tozeur","توزر",33.9197,8.1335],
  ["Kebili","قبلي",33.7044,8.969],["Gabès","قابس",33.8815,10.0982],["Medenine","مدنين",33.3549,10.5055],["Tataouine","تطاوين",32.9297,10.4518]
] as const;

const cityPoint = (lat: number, lon: number) => ({
  x: 35 + ((lon - 7.5) / (11.65 - 7.5)) * 360,
  y: 30 + ((37.55 - lat) / (37.55 - 30.15)) * 620
});

export default function RegionalMap({ lang = "ar" }: { lang?: Lang }) {
  const isAr = lang === "ar" || lang === "tn";
  const title = lang === "tn" ? "24 ولاية… قلب واحد ينبض" : isAr ? "24 ولاية… قلب واحد ينبض" : lang === "fr" ? "24 gouvernorats, un seul cœur" : "24 governorates, one beating heart";
  const description = lang === "tn" ? "خريطة تونس فيها المدن الرئيسية متاع الولايات الـ24 من الشمال للجنوب." : isAr ? "خريطة تونس بنقاط مضيئة تمثل المدن الرئيسية في كل ولاية، من الشمال إلى الجنوب." : lang === "fr" ? "Une silhouette de la Tunisie avec les principales villes des 24 gouvernorats illuminées, du nord au sud." : "A silhouette of Tunisia with the main city in each of the 24 governorates illuminated, from north to south";
  return <section id="regional-map" className="section bg-[#f3ebdd]">
    <div className="container">
      <div className="eyebrow">{isAr ? (lang === "tn" ? "تونس بـ24 ضوّ" : "تونس في 24 نقطة مضيئة") : lang === "fr" ? "La Tunisie en 24 lumières" : "Tunisia · 24 illuminated cities"}</div>
      <h2 className="font-display text-[clamp(36px,4vw,54px)] mt-4">{title}</h2>
      <p className="max-w-2xl mt-4 text-[#625f55] leading-8">{description}</p>
      <div className="regional-map-frame regional-map-silhouette mt-7">
        <svg className="tunisia-static-map" viewBox="0 0 430 700" role="img" aria-label={isAr ? "خريطة تونس مع 24 مدينة مضيئة" : "Map of Tunisia with 24 illuminated governorate capitals"}>
          <defs>
            <pattern id="tunisia-hex-dots" width="18" height="16" patternUnits="userSpaceOnUse"><path d="M5 1.5 9 4v5l-4 2.5L1 9V4z M14 9.5l4 2.5v5l-4 2.5-4-2.5v-5z" fill="#171914"/></pattern>
            <filter id="city-glow" x="-300%" y="-300%" width="700%" height="700%"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          </defs>
          <path className="tunisia-country-shape" d="M205 18 L229 24 247 17 263 28 279 26 292 43 310 47 321 65 339 68 351 85 341 105 325 115 319 139 329 162 348 181 345 205 361 224 350 244 358 264 347 286 355 306 343 325 359 342 373 360 367 382 380 402 373 424 383 445 377 467 389 490 380 514 362 529 355 550 340 565 329 586 311 599 302 620 283 631 275 650 257 665 242 685 226 674 219 650 210 623 204 595 196 567 190 540 181 514 165 493 146 480 129 462 111 448 98 429 83 411 77 389 63 372 59 349 48 331 44 306 51 286 67 272 80 254 102 243 116 225 128 205 142 190 148 170 160 157 164 135 176 117 174 98 185 83 183 62 195 47 Z"/>
          <path d="M362 267 l8 -8 5 3 -6 10 -9 4" fill="none" stroke="#252820" strokeWidth="1.4"/>
          {cities.map(([en, ar, lat, lon]) => { const point = cityPoint(lat, lon); return <g key={en} className="tunisia-city-point" transform={`translate(${point.x} ${point.y})`}><circle r="8" className="city-halo"/><circle r="3.8" className="city-core"/><title>{isAr ? ar : en}</title></g>; })}
        </svg>
        <div className="regional-map-caption">{isAr ? "24 ولاية · 24 مدينة رئيسية" : lang === "fr" ? "24 gouvernorats · 24 villes principales" : "24 governorates · 24 main cities"}</div>
      </div>
      <p className="text-xs text-[#777267] mt-3">{isAr ? "النقاط المضيئة تمثل مراكز الولايات." : lang === "fr" ? "Chaque point lumineux représente le chef-lieu d’un gouvernorat." : "Each illuminated point represents a governorate capital."}</p>
    </div>
  </section>;
}
