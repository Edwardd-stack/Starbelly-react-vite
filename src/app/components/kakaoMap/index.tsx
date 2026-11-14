import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { LuMapPin } from "react-icons/lu";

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

/** Restoran joylashuvi — Kakao Map (VITE_KAKAO_MAP_KEY) */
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

  // Kalit yo'q yoki SDK yuklanmadi — Kakao Map saytiga havola
  if (failed)
    return (
      <a
        className="map-fallback"
        href={`https://map.kakao.com/link/map/${name},${lat},${lng}`}
        target="_blank"
        rel="noreferrer"
      >
        <LuMapPin /> {t("help.openMap")}
      </a>
    );

  return <div ref={containerRef} className="kakao-map" aria-label={`${name} location map`} />;
}
