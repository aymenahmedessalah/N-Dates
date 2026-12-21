"use client";

type Lang = "tn" | "en" | "fr" | "ar";

const cities = [
  ["Greater Tunis","تونس الكبرى",36.8065,10.1815],
  ["Nabeul","نابل",36.4513,10.7357],["Zaghouan","زغوان",36.4029,10.1429],["Bizerte","بنزرت",37.2744,9.8739],["Béja","باجة",36.7256,9.1817],
  ["Jendouba","جندوبة",36.5011,8.7802],["Le Kef","الكاف",36.1742,8.7049],["Siliana","سليانة",36.08497,9.37082],["Kairouan","القيروان",35.6781,10.0963],
  ["Kasserine","القصرين",35.1676,8.8365],["Sidi Bouzid","سيدي بوزيد",35.0382,9.4849],["Sousse","سوسة",35.8256,10.63699],["Monastir","المنستير",35.7643,10.8113],
  ["Mahdia","المهدية",35.5047,11.0622],["Sfax","صفاقس",34.7406,10.7603],["Gafsa","قفصة",34.425,8.7842],["Tozeur","توزر",33.9197,8.1335],
  ["Kebili","قبلي",33.7044,8.969],["Gabès","قابس",33.8815,10.0982],["Medenine","مدنين",33.3549,10.5055],["Tataouine","تطاوين",32.9297,10.4518]
] as const;

const cityPoint = (lat: number, lon: number) => ({
  x: 4 + ((lon - 7.5) / (11.65 - 7.5)) * 280,
  y: 8 + ((37.55 - lat) / (37.55 - 30.15)) * 585
});

const tunisiaOutline = "M159,6 L149,10 L146,8 L141,13 L135,13 L135,11 L132,13 L135,13 L132,16 L130,14 L130,16 L122,16 L119,19 L117,17 L118,20 L107,26 L104,24 L106,27 L104,31 L100,32 L101,34 L96,38 L86,38 L79,42 L81,52 L65,54 L69,64 L66,67 L63,65 L65,66 L63,70 L60,69 L58,73 L56,71 L54,74 L49,73 L51,75 L48,78 L49,81 L58,83 L62,87 L60,91 L62,91 L61,97 L58,99 L59,112 L56,115 L57,122 L53,139 L56,149 L60,152 L61,160 L56,182 L57,180 L59,184 L64,186 L62,187 L67,189 L63,191 L65,192 L60,198 L58,193 L60,198 L58,205 L56,205 L57,209 L54,216 L56,229 L51,232 L53,238 L49,240 L49,243 L46,241 L46,246 L41,246 L39,250 L34,253 L31,251 L33,252 L26,256 L21,272 L15,274 L14,272 L8,275 L8,280 L4,280 L3,282 L5,283 L2,284 L3,293 L2,299 L0,299 L5,316 L1,318 L6,318 L8,326 L10,326 L8,329 L12,330 L17,339 L16,348 L18,355 L16,357 L20,358 L18,359 L27,359 L36,367 L44,368 L45,374 L46,372 L50,377 L48,378 L54,383 L51,384 L58,390 L59,398 L57,400 L59,400 L59,408 L57,408 L61,416 L72,422 L76,427 L79,427 L85,435 L83,431 L90,435 L92,439 L94,438 L98,443 L104,445 L107,448 L105,450 L109,449 L112,467 L114,468 L112,471 L115,472 L117,483 L115,484 L118,485 L117,488 L123,508 L122,514 L125,518 L128,539 L130,540 L128,542 L130,544 L129,547 L130,545 L133,553 L133,563 L135,563 L139,581 L138,586 L139,584 L143,601 L159,592 L169,591 L174,582 L175,584 L176,582 L179,583 L176,580 L179,579 L177,578 L180,574 L183,576 L180,574 L189,562 L191,563 L189,561 L193,558 L195,549 L199,550 L196,548 L198,547 L194,540 L194,531 L189,517 L190,513 L188,513 L184,503 L187,500 L186,496 L188,494 L191,495 L192,490 L194,491 L192,490 L199,480 L209,481 L212,477 L215,479 L213,476 L219,471 L219,461 L221,463 L223,460 L229,463 L231,461 L229,463 L225,461 L231,457 L232,459 L235,449 L239,445 L243,445 L243,443 L245,444 L245,442 L275,428 L277,429 L277,427 L283,426 L281,425 L287,421 L285,417 L287,411 L285,414 L284,410 L278,405 L278,384 L282,360 L276,357 L278,355 L276,357 L276,354 L273,355 L271,353 L267,357 L260,357 L263,352 L265,355 L267,351 L264,347 L262,349 L258,347 L261,344 L257,345 L254,343 L255,327 L246,322 L246,320 L243,322 L239,321 L242,317 L244,319 L244,317 L247,317 L245,314 L249,310 L253,310 L246,305 L244,301 L237,302 L231,299 L227,302 L226,306 L228,308 L224,312 L226,310 L227,315 L219,317 L223,315 L224,317 L221,319 L216,318 L214,321 L209,321 L206,319 L207,314 L204,316 L207,316 L205,319 L198,315 L200,312 L197,309 L199,308 L195,307 L198,304 L199,306 L197,304 L193,307 L188,304 L189,302 L188,304 L185,301 L186,298 L185,300 L183,294 L181,295 L180,291 L182,289 L179,288 L181,287 L178,284 L178,278 L180,279 L181,274 L182,277 L181,273 L183,273 L183,270 L187,271 L184,269 L185,266 L189,266 L187,265 L196,261 L198,257 L204,258 L206,253 L208,255 L206,257 L212,252 L208,253 L207,251 L218,248 L220,240 L226,239 L235,227 L239,229 L237,226 L240,223 L238,222 L241,219 L244,220 L241,219 L241,213 L244,213 L244,209 L248,206 L248,200 L252,197 L250,196 L255,194 L254,192 L259,187 L261,188 L257,187 L256,184 L254,185 L252,183 L254,179 L252,181 L249,176 L251,175 L250,168 L252,165 L248,158 L250,156 L255,161 L250,156 L250,152 L236,149 L236,140 L234,142 L231,141 L232,138 L230,136 L232,138 L229,139 L230,142 L224,140 L219,135 L219,130 L214,125 L215,121 L214,124 L210,116 L211,100 L215,92 L232,85 L233,87 L236,84 L237,75 L243,68 L241,67 L246,60 L247,62 L248,56 L252,52 L253,54 L257,48 L250,36 L251,29 L247,29 L243,32 L241,31 L230,44 L226,46 L224,44 L225,47 L219,46 L216,48 L212,58 L210,56 L208,59 L204,58 L202,60 L201,57 L200,59 L197,56 L202,47 L194,41 L195,39 L191,37 L189,31 L194,29 L192,25 L195,22 L199,22 L196,21 L198,18 L195,21 L190,19 L189,16 L184,16 L178,12 L177,15 L168,13 L167,8 L160,8Z";

export default function RegionalMap({ lang = "ar" }: { lang?: Lang }) {
  const isAr = lang === "ar" || lang === "tn";
  const title = lang === "tn" ? "24 ولاية… قلب واحد ينبض" : isAr ? "24 ولاية… قلب واحد ينبض" : lang === "fr" ? "24 gouvernorats, un seul cœur" : "24 governorates, one beating heart";
  const description = lang === "tn" ? "خريطة تونس فيها مراكز الولايات الكل، مع تجميع تونس وأريانة وبن عروس ومنوبة في نقطة تونس الكبرى." : isAr ? "خريطة تونس بنقاط مضيئة تمثل مراكز الولايات، مع تجميع تونس وأريانة وبن عروس ومنوبة في نقطة واحدة لتونس الكبرى." : lang === "fr" ? "Une silhouette de la Tunisie avec les principales villes des 24 gouvernorats illuminées, du nord au sud." : "A silhouette of Tunisia with the main city in each of the 21 illuminated regional hubs, with Greater Tunis grouped as one, from north to south.";
  return <section id="regional-map" className="section bg-[#f3ebdd]">
    <div className="container">
      <div className="eyebrow">{isAr ? (lang === "tn" ? "تونس بـ24 ضوّ" : "تونس في 24 نقطة مضيئة") : lang === "fr" ? "La Tunisie en 24 lumières" : "Tunisia · 24 illuminated cities"}</div>
      <h2 className="font-display text-[clamp(36px,4vw,54px)] mt-4">{title}</h2>
      <p className="max-w-2xl mt-4 text-[#625f55] leading-8">{description}</p>
      <div className="regional-map-frame regional-map-silhouette mt-7">
        <svg className="tunisia-static-map" viewBox="0 0 288 607" role="img" aria-label={isAr ? "خريطة تونس مع 24 مدينة مضيئة" : "Map of Tunisia with 24 illuminated governorate capitals"}>
          <defs>
            <pattern id="tunisia-hex-dots" width="18" height="16" patternUnits="userSpaceOnUse">
              <path d="M5 1 L9 3.5 L9 8.5 L5 11 L1 8.5 L1 3.5 Z" fill="#171914"/>
              <path d="M14 9 L18 11.5 L18 16.5 L14 19 L10 16.5 L10 11.5 Z" fill="#171914"/>
            </pattern>
            <clipPath id="tunisia-map-clip"><path d={tunisiaOutline}/></clipPath>
            <filter id="city-glow" x="-300%" y="-300%" width="700%" height="700%"><feGaussianBlur stdDeviation="4" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          </defs>
          <path d={tunisiaOutline} fill="url(#tunisia-hex-dots)" stroke="#171914" strokeWidth="1.4" strokeLinejoin="round"/>
          <path d="M268 225 L264 223 L257 228 L257 232 L253 235 L249 236 L249 234 L247 236 L245 232 L243 236 L241 234 L240 238 L242 235 L244 239 L251 240 L253 238 L254 239 L254 237 L258 239 L259 235 L261 237 L262 234 Z" fill="url(#tunisia-hex-dots)" stroke="#171914" strokeWidth="1"/>
          {cities.map(([en, ar, lat, lon]) => { const point = cityPoint(lat, lon); return <g key={en} className="tunisia-city-point" transform={`translate(${point.x} ${point.y})`}><circle r="8" className="city-halo"/><circle r="3.8" className="city-core"/><title>{isAr ? ar : en}</title></g>; })}
        </svg>
        <div className="regional-map-caption">{isAr ? "24 ولاية · تونس الكبرى + 20 نقطة جهوية" : lang === "fr" ? "24 gouvernorats · Grand Tunis + 20 autres points" : "24 governorates · Greater Tunis + 20 other points"}</div>
      </div>
      <p className="text-xs text-[#777267] mt-3">{isAr ? "تونس وأريانة وبن عروس ومنوبة ممثلة بنقطة واحدة: تونس الكبرى." : lang === "fr" ? "Tunis, Ariana, Ben Arous et Manouba sont regroupés sous un seul point : le Grand Tunis." : "Tunis, Ariana, Ben Arous and Manouba are grouped into one Greater Tunis marker."}</p>
    </div>
  </section>;
}
