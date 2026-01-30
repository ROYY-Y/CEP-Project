"use client";

import { useRef } from "react";
import Script from "next/script";


function randomColor() {
  return "#" + Math.floor(Math.random()*16777215).toString(16);
}

export default function GoogleMap() {
  const mapRef = useRef<HTMLDivElement>(null);

  const initMap = () => {
    if (!mapRef.current) return;

    const southThailandBounds = {
      north: 11.03,
      south: 5.5,
      west: 97.0,
      east: 102.5,
    };

    const map = new google.maps.Map(mapRef.current!, {
      center: { lat: 8.5, lng: 99.5 }, // จุดกลางภาคใต้
      zoom: 7,
      restriction: {
        latLngBounds: southThailandBounds,
        strictBounds: true,
      },
    });

    map.data.loadGeoJson("/thailand-provinces.geojson");
    map.data.setStyle((feature: any) => {
      const province = feature.getProperty("NAME_1"); // 👈 ใช้อันนี้

      let color = "#cccccc";

      const southernProvinces = [
        "Chumphon",
        "Ranong",
        "Surat Thani",
        "Phangnga",
        "Phuket",
        "Krabi",
        "Nakhon Si Thammarat",
        "Trang",
        "Phatthalung",
        "Satun",
        "Songkhla",
        "Pattani",
        "Yala",
        "Narathiwat"
      ];

      southernProvinces.forEach(e => {
        if(province === e) color = randomColor();
      });


      return {
        fillColor: color,
        strokeColor: "#333",
        strokeWeight: 1,
        fillOpacity: 0.6,
      };
    });


  };

  return (
    <>
      <Script
        src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`}
        strategy="afterInteractive"
        onLoad={initMap}   // 🔥 รอ script โหลดก่อน
      />
      <div
        ref={mapRef}
        style={{ width: "50%", height: "100%" }}
      />
    </>
  );
}
