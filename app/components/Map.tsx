'use client';

import maplibregl from 'maplibre-gl';
import { useEffect } from 'react';

export default function Map() {
  useEffect(() => {
    const map = new maplibregl.Map({
      container: "map",
      style: "https://demotiles.maplibre.org/style.json",
      center: [120.3, 22.6],
      zoom: 10,
    });
  }, []);

  return <div id="map" className="w-2/3 h-125" />;
}