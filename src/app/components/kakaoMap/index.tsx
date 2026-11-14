import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    kakao?: any;
  }
}

const APP_KEY = import.meta.env.VITE_KAKAO_MAP_KEY;
let loader: Promise<void> | null = null;

// SDK skriptini bir marta yuklaydi (autoload=false -> kakao.maps.load)
const loadKakaoSdk = (): Promise<void> => {
  if (window.kakao?.maps) return Promise.resolve();
  if (loader) return loader;
  loader = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${APP_KEY}&autoload=false`;
    script.async = true;
    script.onload = () => window.kakao.maps.load(() => resolve());
    script.onerror = () => {
      loader = null;
      reject(new Error("Kakao Map SDK failed to load"));
    };
    document.head.appendChild(script);
  });
  return loader;
};

interface KakaoMapProps {
  lat: number;
  lng: number;
  name: string;
}

/** Restoran joylashuvi. Kakao kaliti bo'lmasa yoki SDK yuklanmasa — OpenStreetMap (kalitsiz) ko'rsatiladi */
export default function KakaoMap({ lat, lng, name }: KakaoMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();
  const [failed, setFailed] = useState(!APP_KEY);

  useEffect(() => {
    if (!APP_KEY || !containerRef.current) return;
    let cancelled = false;

    loadKakaoSdk()
      .then(() => {
        if (cancelled || !containerRef.current) return;
        const { maps } = window.kakao;
        const position = new maps.LatLng(lat, lng);
        const map = new maps.Map(containerRef.current, { center: position, level: 3 });
        new maps.Marker({ map, position });
        new maps.CustomOverlay({
          map,
          position,
          yAnchor: 2.6,
          content: `<div class="kakao-label">${name}</div>`,
        });
        map.addControl(new maps.ZoomControl(), maps.ControlPosition.RIGHT);
      })
      .catch(() => !cancelled && setFailed(true));

    return () => {
      cancelled = true;
    };
  }, [lat, lng, name]);

  if (failed) {
    const d = 0.006; // xarita chegarasi (taxminan 1 km)
    const bbox = [lng - d, lat - d / 2, lng + d, lat + d / 2].join(",");
    return (
      <iframe
        className="osm-map"
        title={t("help.openMap")}
        src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`}
        loading="lazy"
      />
    );
  }

  return <div ref={containerRef} className="kakao-map" aria-label={`${name} location map`} />;
}
