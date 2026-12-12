import {
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
} from '@vis.gl/react-google-maps';
import { Crosshair, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { useCallback, useState } from 'react';
import { STORE_LOCATION } from '../data/catalog';

interface StoreMapProps {
  heightClassName?: string;
}

function StoreMapContent() {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const map = useMap();

  const handleRecenter = useCallback(() => {
    if (map) {
      map.panTo(STORE_LOCATION.coordinates);
      map.setZoom(17);
      setInfoOpen(true);
    }
  }, [map]);

  return (
    <>
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={STORE_LOCATION.coordinates}
        defaultZoom={17}
        gestureHandling="cooperative"
        disableDefaultUI={false}
        mapTypeControl={false}
        streetViewControl={false}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={STORE_LOCATION.coordinates}
          title={STORE_LOCATION.name}
          onClick={() => setInfoOpen((prev) => !prev)}
        >
          <Pin
            background="#411902"
            borderColor="#FFFFFF"
            glyphColor="#FFD9DD"
            scale={1.25}
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={270}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 text-[#1D1B17] font-body">
              <p className="font-display text-sm font-bold text-[#411902]">
                {STORE_LOCATION.name}
              </p>
              <p className="text-xs text-[#52443D] mt-1 leading-snug">
                {STORE_LOCATION.address}
              </p>
              <p className="text-[11px] font-semibold text-[#A5374F] mt-1">
                {STORE_LOCATION.hours}
              </p>
              <a
                href={STORE_LOCATION.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-[#411902] underline hover:text-[#5C2E14]"
              >
                <Navigation className="w-3 h-3" />
                <span>Get Directions</span>
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>

      <button
        type="button"
        onClick={handleRecenter}
        title="Center map on One More Scoop"
        className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 border border-[#D7C2B9] text-[#411902] font-label text-xs font-semibold shadow-sm hover:bg-[#F9F3EB] transition-colors"
      >
        <Crosshair className="w-3.5 h-3.5" />
        <span>Center Pin</span>
      </button>
    </>
  );
}

export function StoreMap({ heightClassName = 'h-[340px] sm:h-[400px]' }: StoreMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const status = useApiLoadingStatus();

  const hasKey = Boolean(apiKey && apiKey !== 'MY_GOOGLE_MAPS_API_KEY');
  const mapUnavailable =
    !hasKey ||
    status === APILoadingStatus.FAILED ||
    status === APILoadingStatus.AUTH_FAILURE;

  return (
    <div
      className={`relative w-full ${heightClassName} rounded-2xl overflow-hidden border border-[#D7C2B9]/60 bg-[#F9F3EB] shadow-sm`}
    >
      {mapUnavailable ? (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white border border-[#D7C2B9]/60 flex items-center justify-center text-[#411902]">
            <MapPin className="w-6 h-6" />
          </div>
          <div className="max-w-sm">
            <h3 className="font-title text-base font-bold text-[#1D1B17]">
              {STORE_LOCATION.name} — Renukoot
            </h3>
            <p className="font-body text-xs text-[#52443D] mt-1 leading-relaxed">
              {STORE_LOCATION.address}
            </p>
          </div>
          <a
            href={STORE_LOCATION.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#411902] text-white font-label text-xs font-semibold hover:bg-[#5C2E14] transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open in Google Maps</span>
          </a>
        </div>
      ) : (
        <StoreMapContent />
      )}
    </div>
  );
}
