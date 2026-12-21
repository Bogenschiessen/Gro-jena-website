import { useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import { Check, Copy, ExternalLink, Loader2, MapPin, Navigation } from 'lucide-react';
import { CLUB_INFO, type RoutePath } from '../data/clubData';
import { Eyebrow } from './Primitives';

function VenueMapContent({
  position,
  venueName,
  venueAddress,
  directionsUrl,
}: {
  position: { lat: number; lng: number };
  venueName: string;
  venueAddress: string;
  directionsUrl: string;
}) {
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(false);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="flex h-[240px] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-teal/[0.08] to-tan/[0.18] px-6 text-center">
        <MapPin className="h-9 w-9 text-leather" />
        <p className="max-w-[44ch] text-[14.5px] text-ink-soft">
          Die interaktive Karte konnte gerade nicht geladen werden. Du kannst die Navigation aber
          direkt über den Button unten starten.
        </p>
      </div>
    );
  }

  if (
    loadingStatus === APILoadingStatus.LOADING ||
    loadingStatus === APILoadingStatus.NOT_LOADED
  ) {
    return (
      <div className="flex h-[320px] w-full flex-col items-center justify-center gap-3 bg-sand-2 text-ink-soft sm:h-[340px]">
        <Loader2 className="h-6 w-6 animate-spin text-teal" />
        <span className="text-[14px]">Karte wird geladen …</span>
      </div>
    );
  }

  return (
    <div className="h-[320px] w-full bg-sand-2 sm:h-[340px]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={position}
        defaultZoom={17}
        defaultMapTypeId="hybrid"
        gestureHandling="cooperative"
        mapTypeControl
        streetViewControl={false}
        fullscreenControl
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        className="h-full w-full"
      >
        <AdvancedMarker
          ref={markerRef}
          position={position}
          title={venueName}
          onClick={() => setInfoOpen(true)}
        >
          <Pin background="#846349" borderColor="#2c3a37" glyphColor="#f2f0ec" />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={260}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="font-body text-ink">
              <div className="font-display text-[15px] font-semibold leading-snug">
                {venueName}
              </div>
              <div className="mt-1 text-[12.5px] text-ink-soft">{venueAddress}</div>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-teal underline underline-offset-2 hover:text-leather"
              >
                <Navigation className="h-3.5 w-3.5" />
                Route planen
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export function TournamentMapCard({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const [copied, setCopied] = useState(false);
  const { name, address, query, lat, lng, directionsUrl } = CLUB_INFO.tournamentVenue;
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '').trim();
  const position = { lat, lng };

  const openInMapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  const handleCopyAddress = async () => {
    const copyText = `${name}, ${address} (${lat}, ${lng})`;
    try {
      await navigator.clipboard.writeText(copyText || query);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = copyText || query;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <div className="max-w-[760px] overflow-hidden rounded-[3px] border border-ink/10 bg-white">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/10 px-6 py-5 sm:px-7">
        <div>
          <Eyebrow>Turnierort · 06.11.2027</Eyebrow>
          <h3 className="mt-2.5 flex items-center gap-2 font-display text-[22px] font-semibold text-ink">
            <MapPin className="h-5 w-5 shrink-0 text-leather" />
            {name}
          </h3>
          <p className="mt-1 text-[14.5px] text-ink-soft">{address}</p>
        </div>

        <button
          type="button"
          onClick={handleCopyAddress}
          className="inline-flex cursor-pointer items-center gap-2 rounded-[3px] border border-ink/15 bg-sand px-3.5 py-2 text-[13px] font-semibold text-ink-soft transition-colors hover:border-teal hover:text-teal"
        >
          {copied ? <Check className="h-4 w-4 text-teal" /> : <Copy className="h-4 w-4" />}
          {copied ? 'Kopiert!' : 'Adresse kopieren'}
        </button>
      </div>

      {apiKey ? (
        <APIProvider apiKey={apiKey} language="de" region="DE" libraries={['marker']}>
          <VenueMapContent
            position={position}
            venueName={name}
            venueAddress={address}
            directionsUrl={directionsUrl}
          />
        </APIProvider>
      ) : (
        <div className="flex h-[240px] flex-col items-center justify-center gap-3 bg-gradient-to-br from-teal/[0.08] to-tan/[0.18] px-6 text-center">
          <MapPin className="h-10 w-10 text-leather" />
          <p className="max-w-[42ch] text-[14.5px] text-ink-soft">
            Die interaktive Kartenvorschau ist verfügbar, sobald der Google-Maps-Schlüssel
            eingerichtet ist. Du kannst dich aber direkt über den Button navigieren lassen.
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 bg-sand/50 px-6 py-4 sm:px-7">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[3px] bg-leather px-5 py-2.5 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-leather-light"
          >
            <Navigation className="h-4 w-4" />
            Route planen (Google Maps)
          </a>
          <a
            href={openInMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[3px] border border-teal px-4 py-2.5 text-[14px] font-semibold text-teal transition-colors hover:bg-teal/[0.08]"
          >
            <ExternalLink className="h-4 w-4" />
            In Google Maps öffnen
          </a>
        </div>

        <p className="m-0 text-[12px] text-ink-soft/75">
          Kartenbereitstellung über Google Maps ·{' '}
          <a
            href="#/datenschutz"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/datenschutz');
            }}
            className="text-teal underline underline-offset-2 hover:text-leather"
          >
            Datenschutz
          </a>
        </p>
      </div>
    </div>
  );
}
