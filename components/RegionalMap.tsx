"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { GeoJSON as GeoJSONType } from "geojson";
import "leaflet/dist/leaflet.css";

const MapContainer = dynamic(() => import("react-leaflet").then(m => m.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import("react-leaflet").then(m => m.TileLayer), { ssr: false });
const Marker = dynamic(() => import("react-leaflet").then(m => m.Marker), { ssr: false });
const Popup = dynamic(() => import("react-leaflet").then(m => m.Popup), { ssr: false });
const GeoJSONLayer = dynamic(() => import("react-leaflet").then(m => m.GeoJSON), { ssr: false });

const capitals = [
  ["Tunis","تونس",36.8065,10.1815],["Ariana","أريانة",36.8625,10.1956],["Ben Arous","بن عروس",36.7531,10.2189],["Manouba","منوبة",36.8080,10.0972],
  ["Nabeul","نابل",36.4513,10.7357],["Zaghouan","زغوان",36.4029,10.1429],["Bizerte","بنزرت",37.2744,9.8739],["Béja","باجة",36.7256,9.1817],
  ["Jendouba","جندوبة",36.5011,8.7802],["Le Kef","الكاف",36.1742,8.7049],["Siliana","سليانة",36.08497,9.37082],["Kairouan","القيروان",35.6781,10.0963],
  ["Kasserine","القصرين",35.1676,8.8365],["Sidi Bouzid","سيدي بوزيد",35.0382,9.4849],["Sousse","سوسة",35.8256,10.63699],["Monastir","المنستير",35.7643,10.8113],
  ["Mahdia","المهدية",35.5047,11.0622],["Sfax","صفاقس",34.7406,10.7603],["Gafsa","قفصة",34.425,8.7842],["Tozeur","توزر",33.9197,8.1335],
  ["Kebili","قبلي",33.7044,8.9690],["Gabès","قابس",33.8815,10.0982],["Medenine","مدنين",33.3549,10.5055],["Tataouine","تطاوين",32.9297,10.4518]
] as const;

export default function RegionalMap({ lang = "en" }: { lang?: "ar" | "fr" | "en" }) {
  const [country, setCountry] = useState("TN");
  const [center, setCenter] = useState<[number, number]>([34, 9.5]);
  const [zoom, setZoom] = useState(6);
  const [geo, setGeo] = useState<GeoJSONType | null>(null);
  const [ready, setReady] = useState(false);
  const isAr = lang === "ar";
  const title = isAr ? "من نفزاوة إلى العالم" : lang === "fr" ? "De Nefzaoua au monde" : "From Nefzaoua to the world";
  const description = isAr ? "اكتشف مناطق تونس ونقاط التواصل في الولايات الـ24. تتغير الخريطة تلقائياً حسب بلد زيارتك." : lang === "fr" ? "Explorez les 24 gouvernorats tunisiens. La carte s’adapte automatiquement au pays de votre visite." : "Explore Tunisia’s 24 governorates and regional connection points. The map adapts to your country of visit.";
  useEffect(() => {
    let active = true;
    fetch("https://ipapi.co/json/").then(r => r.ok ? r.json() : null).then(async data => {
      if (!active) return;
      const code = String(data?.country_code || "TN").toUpperCase();
      setCountry(code);
      if (code !== "TN" && Number.isFinite(Number(data?.latitude)) && Number.isFinite(Number(data?.longitude))) {
        setCenter([Number(data.latitude), Number(data.longitude)]);
        setZoom(4);
      }
      setReady(true);
    }).catch(() => { if (active) setReady(true); });
    fetch("https://cdn.jsdelivr.net/gh/Alaa-Taieb/map-tunisia@v1.3.0/dist/geojson/tunisia-governorates-medium.geojson")
      .then(r => r.ok ? r.json() : null).then(data => { if (active && data) setGeo(data); }).catch(() => {});
    return () => { active = false; };
  }, []);
  const tunisia = country === "TN";
  return <section id="regional-map" className="section bg-[#f3ebdd]">
    <div className="container">
      <div className="eyebrow">{isAr ? "شبكة التوزيع" : lang === "fr" ? "Réseau & destinations" : "Network & destinations"}</div>
      <h2 className="font-display text-[clamp(36px,4vw,54px)] mt-4">{title}</h2>
      <p className="max-w-2xl mt-4 text-[#625f55] leading-8">{description}</p>
      <div className="flex flex-wrap gap-3 mt-6 text-xs uppercase tracking-widest">
        <span className="px-4 py-2 bg-[#123d2d] text-white">{tunisia ? "Tunisia · 24 governorates" : `Visitor region · ${country}`}</span>
        <span className="px-4 py-2 border border-[#c6a46a] text-[#123d2d]">{tunisia ? "Local network view" : "Global map view"}</span>
      </div>
      <div className="regional-map-frame mt-7">
        {ready ? <MapContainer key={country} center={center} zoom={zoom} scrollWheelZoom={false} className="regional-leaflet-map">
          <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
          {tunisia && geo && <GeoJSONLayer data={geo as never} style={() => ({ color:"#c6a46a", weight:1.4, fillColor:"#123d2d", fillOpacity:.12 })}/>}
          {tunisia ? capitals.map(([en,ar,lat,lon]) => <Marker key={en} position={[lat,lon]}><Popup><strong>{lang === "ar" ? ar : en}</strong><br/>NEFZAOUA DATES · Tunisia</Popup></Marker>) : <Marker position={center}><Popup>{country} · Visitor location by IP region</Popup></Marker>}
        </MapContainer> : <div className="regional-map-loading">Loading regional map…</div>}
      </div>
      <p className="text-xs text-[#777267] mt-3">{isAr ? "تحديد البلد تقريبي ويعتمد على عنوان IP، ولا يعرض موقعك الدقيق." : "Country detection is approximate and based on IP address; your precise location is not displayed. Map data © OpenStreetMap contributors."}</p>
    </div>
  </section>;
}
