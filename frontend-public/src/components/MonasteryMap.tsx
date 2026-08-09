'use client';

import { useEffect, useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-markercluster';
import { Icon, DivIcon, LatLngTuple } from 'leaflet';
import Link from 'next/link';
import { MapPin, ExternalLink, Calendar } from 'lucide-react';
import { Monastery } from '@/types';
import 'leaflet/dist/leaflet.css';
import 'react-leaflet-markercluster/styles';

function MapResizer({ monasteries }: { monasteries: Monastery[] }) {
  const map = useMap();

  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize();
      if (monasteries.length > 1) {
        const points: LatLngTuple[] = monasteries.map((m) => [
          m.location.latitude,
          m.location.longitude,
        ]);
        map.fitBounds(points, { padding: [40, 40], maxZoom: 12 });
      }
    }, 250);

    const container = map.getContainer();
    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    resizeObserver.observe(container);

    return () => {
      clearTimeout(timer);
      resizeObserver.disconnect();
    };
  }, [map, monasteries]);

  return null;
}

/** Custom orange/amber cluster icon matching the site theme */
export const createClusterIcon = (cluster: { getChildCount: () => number }): DivIcon => {
  const count = cluster.getChildCount();
  let size = 40;
  let fontSize = '14px';
  if (count > 50) {
    size = 56;
    fontSize = '16px';
  } else if (count > 20) {
    size = 48;
    fontSize = '15px';
  }
  return new DivIcon({
    html: `<div style="
      background: linear-gradient(135deg, #f97316, #ea580c);
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 700;
      font-size: ${fontSize};
      font-family: system-ui, sans-serif;
      border: 3px solid white;
      box-shadow: 0 2px 8px rgba(0,0,0,0.25);
    ">${count}</div>`,
    className: 'monastery-cluster-icon',
    iconSize: [size, size] as [number, number],
    iconAnchor: [size / 2, size / 2] as [number, number],
  });
};

/** Default marker icon configuration */
const createDefaultIcon = () => {
  try {
    return new Icon({
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41],
    });
  } catch (error) {
    console.warn('Failed to create custom icon, using default');
    return undefined;
  }
};

type MapStyle = 'voyager' | 'satellite' | 'topo';

const TILE_LAYERS: Record<MapStyle, { url: string; attribution: string; name: string; icon: string }> = {
  voyager: {
    name: 'Street',
    icon: '🗺️',
    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
  },
  satellite: {
    name: 'Satellite',
    icon: '🛰️',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS',
  },
  topo: {
    name: 'Topographic',
    icon: '🏔️',
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors, SRTM | OpenTopoMap',
  },
};

const getMonasteryElevation = (id: string): number => {
  const elevations: Record<string, number> = {
    pemayangtse: 2085,
    enchey: 2000,
    tashiding: 1795,
    rumtek: 1500,
    ranka: 1600,
    dubdi: 2100,
  };
  return elevations[id.toLowerCase()] || 1800;
};

function MapFlyTo({ targetPosition }: { targetPosition?: LatLngTuple }) {
  const map = useMap();
  useEffect(() => {
    if (targetPosition) {
      map.flyTo(targetPosition, 13, { duration: 1.2 });
    }
  }, [map, targetPosition]);
  return null;
}

interface MonasteryMapProps {
  monasteries: Monastery[];
  center?: LatLngTuple;
  zoom?: number;
  height?: string;
}

function MonasteryMapComponent({ 
  monasteries, 
  center = [27.3389, 88.6065], // Default to Sikkim center
  zoom = 9,
  height = '500px'
}: MonasteryMapProps) {
  const [isClient, setIsClient] = useState(false);
  const [mapIcon, setMapIcon] = useState<Icon | undefined>();
  const [activeStyle, setActiveStyle] = useState<MapStyle>('voyager');

  useEffect(() => {
    setIsClient(true);
    setMapIcon(createDefaultIcon());
  }, []);

  // Compute flyTo target if search returns a single result
  const flyToTarget: LatLngTuple | undefined = useMemo(() => {
    if (monasteries.length === 1) {
      return [monasteries[0].location.latitude, monasteries[0].location.longitude];
    }
    return undefined;
  }, [monasteries]);

  if (!isClient) {
    return (
      <div 
        className="bg-gray-200 rounded-lg flex items-center justify-center"
        style={{ height }}
      >
        <div className="text-center">
          <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
          <p className="text-gray-600">Loading map...</p>
        </div>
      </div>
    );
  }

  const currentLayer = TILE_LAYERS[activeStyle];

  return (
    <div className="relative rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-800" style={{ height }}>
      {/* Floating Style Control Buttons */}
      <div className="absolute top-3 right-3 z-[1000] flex bg-white/90 dark:bg-gray-900/90 backdrop-blur-md p-1 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 space-x-1">
        {(Object.keys(TILE_LAYERS) as MapStyle[]).map((style) => (
          <button
            key={style}
            onClick={() => setActiveStyle(style)}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center space-x-1 transition-all ${
              activeStyle === style
                ? 'bg-orange-600 text-white shadow'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            <span>{TILE_LAYERS[style].icon}</span>
            <span>{TILE_LAYERS[style].name}</span>
          </button>
        ))}
      </div>

      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        <MapResizer monasteries={monasteries} />
        <MapFlyTo targetPosition={flyToTarget} />
        <TileLayer
          key={activeStyle}
          attribution={currentLayer.attribution}
          url={currentLayer.url}
        />
        
        <MarkerClusterGroup
          maxClusterRadius={60}
          spiderfyOnMaxZoom={true}
          showCoverageOnHover={false}
          zoomToBoundsOnClick={true}
          disableClusteringAtZoom={15}
          iconCreateFunction={createClusterIcon}
        >
          {monasteries.map((monastery) => {
            const position: LatLngTuple = [
              monastery.location.latitude,
              monastery.location.longitude
            ];
            const elevation = getMonasteryElevation(monastery.id);

            return (
              <Marker
                key={monastery.id}
                position={position}
                icon={mapIcon}
              >
                <Popup maxWidth={300} className="monastery-popup">
                  <div className="p-2">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-bold text-lg text-gray-900 leading-tight">
                        {monastery.name}
                      </h3>
                      <span className="inline-flex items-center text-[11px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full shrink-0">
                        🏔️ {elevation}m
                      </span>
                    </div>

                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {monastery.description}
                    </p>

                    <div className="flex items-center text-gray-500 text-sm mb-2">
                      <Calendar className="h-4 w-4 mr-1 text-orange-500" />
                      <span>Founded in {monastery.foundedYear}</span>
                    </div>

                    <div className="flex items-center text-gray-500 text-sm mb-4">
                      <MapPin className="h-4 w-4 mr-1 text-orange-500" />
                      <span className="line-clamp-1">{monastery.location.address}</span>
                    </div>

                    <div className="flex flex-col space-y-2">
                      <Link
                        href={`/monasteries/${monastery.id}`}
                        className="inline-flex items-center justify-center px-3 py-2 bg-orange-600 text-white text-sm font-medium rounded hover:bg-orange-700 transition-colors"
                      >
                        View Details
                        <ExternalLink className="ml-1 h-3 w-3" />
                      </Link>

                      {monastery.virtualTourId && (
                        <Link
                          href={`/tours/${monastery.virtualTourId}`}
                          className="inline-flex items-center justify-center px-3 py-2 bg-purple-100 text-purple-700 text-sm font-medium rounded hover:bg-purple-200 transition-colors"
                        >
                          360° Tour
                        </Link>
                      )}
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MarkerClusterGroup>
      </MapContainer>
    </div>
  );
}

// Dynamic import to avoid SSR issues with Leaflet
const MonasteryMap = dynamic(() => Promise.resolve(MonasteryMapComponent), {
  ssr: false,
  loading: () => (
    <div className="bg-gray-200 rounded-lg flex items-center justify-center h-96">
      <div className="text-center">
        <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
        <p className="text-gray-600">Loading map...</p>
      </div>
    </div>
  ),
});

export default MonasteryMap;
