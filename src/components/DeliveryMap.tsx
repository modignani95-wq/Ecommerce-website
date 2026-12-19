import React, {useState} from 'react';
import {
  AdvancedMarker,
  Map as GoogleMap,
  InfoWindow,
  Pin,
} from '@vis.gl/react-google-maps';
import {ExternalLink, MapPin, Navigation, Store} from 'lucide-react';
import {STORE_COORDS, STORE_NAME} from '../data/seed';
import {buildGoogleMapsDirectionsUrl} from '../utils/format';

interface DeliveryMapProps {
  lat: number;
  lng: number;
  label?: string;
  address?: string;
  heightClassName?: string;
  interactive?: boolean;
  showStoreOrigin?: boolean;
  onPickLocation?: (coords: {lat: number; lng: number}) => void;
  quotaExceeded?: boolean;
  compact?: boolean;
}

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

export const DeliveryMap: React.FC<DeliveryMapProps> = ({
  lat,
  lng,
  label = 'Delivery Pin',
  address,
  heightClassName = 'h-[240px]',
  interactive = false,
  showStoreOrigin = true,
  onPickLocation,
  quotaExceeded = false,
  compact = false,
}) => {
  const [selectedInfo, setSelectedInfo] = useState<'customer' | 'store' | null>(null);
  const canRenderLiveMap = Boolean(MAPS_API_KEY) && !quotaExceeded;
  const directionsUrl = buildGoogleMapsDirectionsUrl(lat, lng);

  if (!canRenderLiveMap) {
    return (
      <div
        className={`relative w-full ${heightClassName} rounded-2xl border border-[#E2E8F0] bg-gradient-to-br from-[#EBF3FA] via-[#F8F9FA] to-[#E6F4F4] overflow-hidden flex flex-col justify-between p-4`}
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
          viewBox="0 0 400 240"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 60H400M0 120H400M0 180H400M80 0V240M160 0V240M240 0V240M320 0V240" stroke="#94A3B8" strokeWidth="0.8" />
          <path d="M-10 175 Q 110 140 205 112 T 415 58" stroke="#0A4D92" strokeWidth="2.5" strokeDasharray="6 5" fill="none" />
        </svg>

        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A2332] bg-white/95 border border-[#E2E8F0] rounded-full px-3 py-1 shadow-xs">
            <MapPin className="w-3.5 h-3.5 text-[#F57C00]" />
            {label}
          </span>
          <span className="text-[11px] font-mono tabular-nums text-[#64748B] bg-white/95 border border-[#E2E8F0] rounded-full px-2.5 py-1 shadow-xs">
            {lat.toFixed(4)}, {lng.toFixed(4)}
          </span>
        </div>

        <div className="relative z-10 flex flex-wrap items-end justify-between gap-2">
          <div className="bg-white/95 border border-[#E2E8F0] rounded-xl px-3 py-2 max-w-[65%] shadow-xs">
            <p className="text-xs font-semibold text-[#1A2332] truncate">{label}</p>
            {address && <p className="text-[11px] text-[#64748B] truncate">{address}</p>}
          </div>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0A4D92] text-white text-xs font-semibold px-3.5 py-2 hover:bg-[#07396D] transition-colors whitespace-nowrap shrink-0 shadow-sm"
          >
            <Navigation className="w-3.5 h-3.5" />
            Google Maps
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full ${heightClassName} rounded-2xl border border-[#E2E8F0] overflow-hidden bg-[#E5E7EB]`}>
      <GoogleMap
        mapId="DEMO_MAP_ID"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        defaultCenter={{lat, lng}}
        center={interactive ? undefined : {lat, lng}}
        defaultZoom={showStoreOrigin ? 13 : 15}
        gestureHandling={interactive ? 'greedy' : 'cooperative'}
        disableDefaultUI={compact}
        zoomControl={!compact}
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={!compact}
        className="w-full h-full"
        onClick={(ev) => {
          if (!interactive || !onPickLocation || !ev.detail.latLng) return;
          onPickLocation({
            lat: Number(ev.detail.latLng.lat.toFixed(6)),
            lng: Number(ev.detail.latLng.lng.toFixed(6)),
          });
        }}
      >
        {showStoreOrigin && (
          <AdvancedMarker
            position={STORE_COORDS}
            title={STORE_NAME}
            onClick={() => setSelectedInfo('store')}
          >
            <Pin background="#0A4D92" borderColor="#FFFFFF" glyphColor="#FFFFFF">
              <Store className="w-3.5 h-3.5" />
            </Pin>
          </AdvancedMarker>
        )}

        <AdvancedMarker
          position={{lat, lng}}
          title={label}
          onClick={() => setSelectedInfo('customer')}
        >
          <Pin background="#F57C00" borderColor="#FFFFFF" glyphColor="#FFFFFF" scale={1.15} />
        </AdvancedMarker>

        {selectedInfo === 'customer' && (
          <InfoWindow position={{lat, lng}} onCloseClick={() => setSelectedInfo(null)}>
            <div className="p-1 max-w-[200px]">
              <p className="text-xs font-semibold text-[#1A2332]">{label}</p>
              {address && <p className="text-[11px] text-[#64748B] mt-0.5">{address}</p>}
              <p className="text-[10px] font-mono tabular-nums text-[#64748B] mt-1">
                {lat.toFixed(5)}, {lng.toFixed(5)}
              </p>
            </div>
          </InfoWindow>
        )}

        {selectedInfo === 'store' && (
          <InfoWindow position={STORE_COORDS} onCloseClick={() => setSelectedInfo(null)}>
            <div className="p-1">
              <p className="text-xs font-semibold text-[#0A4D92]">{STORE_NAME}</p>
              <p className="text-[11px] text-[#64748B]">Balaji Nagar Store Dispatch</p>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>

      {interactive && (
        <div className="absolute top-2.5 left-2.5 z-10 bg-white/95 border border-[#E2E8F0] rounded-full px-3 py-1 text-[11px] font-semibold text-[#1A2332] shadow-sm pointer-events-none">
          Tap map to move pin
        </div>
      )}

      <a
        href={directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-2.5 right-2.5 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#0A4D92] text-white text-xs font-semibold px-3.5 py-2 shadow-md hover:bg-[#07396D] transition-colors whitespace-nowrap"
      >
        <Navigation className="w-3.5 h-3.5" />
        Open in Google Maps
        <ExternalLink className="w-3 h-3 opacity-80" />
      </a>
    </div>
  );
};
