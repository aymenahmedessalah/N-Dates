"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { GeoJSON as GeoJSONType } from "geojson";

const MapContainer = dynamic(() => import("react-leaflet").then(m => m.MapContainer), { ssr: false });
const GeoJSONLayer = dynamic(() => import("react-leaflet").then(m => m.GeoJSON), { ssr: false });
const CircleMarker = dynamic(() => import("react-leaflet").then(m => m.CircleMarker), { ssr: false });
const Tooltip = dynamic(() => import("react-leaflet").then(m => m.Tooltip), { ssr: false });

const capitals = [
  ["Tunis","تونس",36.8065,10.1815],["Ariana","أريانة",36.8625,10.1956],["Ben Arous","بن عروس",36.7531,10.2189],["Manouba","منوبة",36.8080,10.0972],
  ["Nabeul","نابل",36.4513,10.7357],["Zaghouan","زغوان",36.4029,10.1429],["Bizerte","بنزرت",37.2744,9.8739],["Béja","باجة",36.7256,9.1817],
  ["Jendouba","جندوبة",36.5011,8.7802],["Le Kef","الكاف",36.1742,8.7049],["Siliana","سليانة",36.08497,9.37082],["Kairouan","القيروان",35.6781,10.0963],
  ["Kasserine","القصرين",35.1676,8.8365],["Sidi Bouzid","سيدي بوزيد",35.0382,9.4849],["Sousse","سوسة",35.8256,10.63699],["Monastir","المنستير",35.7643,10.8113],
  ["Mahdia","المهدية",35.5047,11.0622],["Sfax","صفاقس",34.7406,10.7603],["Gafsa","قفصة",34.425,8.7842],["Tozeur","توزر",33.9197,8.1335],
  ["Kebili","قبلي",33.7044,8.9690],["Gabès","قابس",33.8815,10.0982],["Medenine","مدنين",33.3549,10.5055],["Tataouine","تطاوين",32.9297,10.4518]
] as const;

export default function RegionalMap({ lang = "en" }: { lang?: "ar" | "fr" | "en" }) {
  const [center] = useState<[number, number]>([34, 9.5]);
  const [geo, setGeo] = useState<GeoJSONType | null>(null);
  const [ready, setReady] = useState(false);
  const isAr = lang === "ar";
  const title = isAr ? "من نفزاوة إلى العالم" : lang === "fr" ? "De Nefzaoua au monde" : "From Nefzaoua to the world";
  const description = isAr ? "اكتشف مناطق تونس ونقاط التواصل في الولايات الـ24. تتغير الخريطة تلقائياً حسب بلد زيارتك." : lang === "fr" ? "Explorez les 24 gouvernorats tunisiens. La carte s’adapte automatiquement au pays de votre visite." : "Explore Tunisia’s 24 governorates and regional connection points. The map adapts to your country of visit.";
  useEffect(() => {
    let active = true;
    fetch("https://cdn.jsdelivr.net/gh/Alaa-Taieb/map-tunisia@v1.3.0/dist/geojson/tunisia-governorates-medium.geojson")
      .then(r => r.ok ? r.json() : null).then(data => { if (active && data) setGeo(data); if (active) setReady(true); }).catch(() => { if (active) setReady(true); });
    return () => { active = false; };
  }, []);
  const mapTitle = isAr ? "24 ولاية… قلب واحد ينبض" : lang === "fr" ? "24 gouvernorats, un seul cœur" : "24 governorates, one beating heart";
  const mapDescription = isAr ? "خريطة تونس بنقاط مضيئة تمثل المدن الرئيسية في كل ولاية، من الشمال إلى الجنوب." : lang === "fr" ? "Une silhouette de la Tunisie avec les principales villes des 24 gouvernorats illuminées, du nord au sud." : "A silhouette of Tunisia with the main city in each of its 24 governorates illuminated, from north to south.";
  return <section id="regional-map" className="section bg-[#f3ebdd]">
    <div className="container">
      <div className="eyebrow">{isAr ? "تونس في 24 نقطة مضيئة" : lang === "fr" ? "La Tunisie en 24 lumières" : "Tunisia · 24 illuminated cities"}</div>
      <h2 className="font-display text-[clamp(36px,4vw,54px)] mt-4">{mapTitle}</h2>
      <p className="max-w-2xl mt-4 text-[#625f55] leading-8">{mapDescription}</p>
      <div className="regional-map-frame regional-map-silhouette mt-7">
        <svg className="regional-pattern-defs" aria-hidden="true"><defs><pattern id="tunisia-hex-dots" width="18" height="16" patternUnits="userSpaceOnUse"><path d="M5 1.5 9 4v5l-4 2.5L1 9V4z M14 9.5l4 2.5v5l-4 2.5-4-2.5v-5z" fill="#171914"/></pattern></defs></svg>
        {ready && geo ? <MapContainer center={center} zoom={6} minZoom={5.7} maxZoom={7} scrollWheelZoom={false} dragging={false} doubleClickZoom={false} zoomControl={false} attributionControl={false} className="regional-leaflet-map">
          <GeoJSONLayer data={geo as never} style={() => ({ color:"#252820", weight:1.5, fillColor:"url(#tunisia-hex-dots)", fillOpacity:1, lineJoin:"round" })}/>
          {capitals.map(([en,ar,lat,lon]) => <CircleMarker key={en} center={[lat,lon]} radius={5} pathOptions={{ color:"#fff7dc", weight:2, fillColor:"#e8b94f", fillOpacity:1, className:"tunisia-city-light" }}><Tooltip direction="top" offset={[0,-7]} opacity={1}>{lang === "ar" ? ar : en}</Tooltip></CircleMarker>)}
        </MapContainer> : <div className="regional-map-loading">{isAr ? "جاري تحميل خريطة تونس…" : lang === "fr" ? "Chargement de la carte…" : "Loading Tunisia map…"}</div>}
        <div className="regional-map-caption">{isAr ? "24 ولاية · 24 مدينة رئيسية" : lang === "fr" ? "24 gouvernorats · 24 villes principales" : "24 governorates · 24 main cities"}</div>
      </div>
      <p className="text-xs text-[#777267] mt-3">{isAr ? "النقاط المضيئة تمثل مراكز الولايات." : lang === "fr" ? "Chaque point lumineux représente le chef-lieu d’un gouvernorat." : "Each illuminated point represents a governorate capital. Map data: Tunisia governorates GeoJSON."}</p>
    </div>
  </section>;
}
