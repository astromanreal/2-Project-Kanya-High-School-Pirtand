import { useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useMap,
} from '@vis.gl/react-google-maps';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SCHOOL_INFO } from '../data/schoolData';

type MapFocusMode = 'campus' | 'udise' | 'both';
type MapStyleType = 'roadmap' | 'hybrid';

interface ContactPageProps {
  quotaExceeded: boolean;
}

const CAMPUS_POS = SCHOOL_INFO.coordinates.campus;
const UDISE_POS = SCHOOL_INFO.coordinates.udiseGeoTag;

function MapViewportController({ focusMode }: { focusMode: MapFocusMode }) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    if (focusMode === 'campus') {
      map.panTo(CAMPUS_POS);
      map.setZoom(16);
    } else if (focusMode === 'udise') {
      map.panTo(UDISE_POS);
      map.setZoom(16);
    } else {
      const bounds = {
        north: Math.max(CAMPUS_POS.lat, UDISE_POS.lat) + 0.0025,
        south: Math.min(CAMPUS_POS.lat, UDISE_POS.lat) - 0.0025,
        east: Math.max(CAMPUS_POS.lng, UDISE_POS.lng) + 0.0035,
        west: Math.min(CAMPUS_POS.lng, UDISE_POS.lng) - 0.0035,
      };
      map.fitBounds(bounds);
    }
  }, [map, focusMode]);

  return null;
}

export function ContactPage({ quotaExceeded }: ContactPageProps) {
  const [focusMode, setFocusMode] = useState<MapFocusMode>('campus');
  const [mapTypeId, setMapTypeId] = useState<MapStyleType>('roadmap');
  const [activeInfoPin, setActiveInfoPin] = useState<'campus' | 'udise' | null>('campus');
  const [copiedField, setCopiedField] = useState<'email' | 'coords' | null>(null);

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  const hasKey = Boolean(apiKey.trim());

  const handleCopy = async (text: string, field: 'email' | 'coords') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <div className="page-enter">
      <PageHeader
        sectionLabel="06 · Location & Contact"
        title="Visit Our Campus in Pirtand Block, Giridih"
        subtitle="Official postal address, institutional email, verified geographic coordinates, and interactive campus directions."
        metaLine={`Campus Pin: ${CAMPUS_POS.lat}, ${CAMPUS_POS.lng} · UDISE+ Geo-tag: ${UDISE_POS.lat}, ${UDISE_POS.lng}`}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details Column */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="space-y-8">
              <div>
                <p className="text-xs font-medium tracking-widest text-[#9C6820] uppercase">
                  Official Address
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#0F1F3D]">
                  {SCHOOL_INFO.name}
                </h2>
                <p className="mt-3 flex items-start gap-3 text-sm leading-relaxed text-[#334155]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B47B2B]" aria-hidden="true" />
                  <span>
                    {SCHOOL_INFO.addressLine}
                    <br />
                    Village &amp; Panchayat: {SCHOOL_INFO.villagePanchayat}
                    <br />
                    Cluster: {SCHOOL_INFO.cluster} · {SCHOOL_INFO.state}, India
                  </span>
                </p>
              </div>

              <div className="border-t border-[#E2E8F0] pt-6">
                <p className="text-xs font-medium tracking-widest text-[#9C6820] uppercase">
                  Official Correspondence
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${SCHOOL_INFO.email}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F1F3D] underline-offset-4 hover:text-[#9C6820] hover:underline"
                  >
                    <Mail className="h-4 w-4 text-[#B47B2B]" aria-hidden="true" />
                    <span>{SCHOOL_INFO.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(SCHOOL_INFO.email, 'email')}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-sm border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#334155] transition-colors hover:border-[#0F1F3D] hover:text-[#0F1F3D]"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2.5 text-xs text-[#64748B]">
                  Office of {SCHOOL_INFO.principalTitle}: {SCHOOL_INFO.principalName}
                </p>
              </div>

              {/* Coordinates Record */}
              <div className="border-t border-[#E2E8F0] pt-6">
                <p className="text-xs font-medium tracking-widest text-[#9C6820] uppercase">
                  Verified Map Coordinates
                </p>
                <dl className="mt-3 space-y-3 text-sm">
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-xs text-[#475569]">
                      Primary Campus Pin
                      <span className="block text-[11px] text-[#64748B]">
                        Google Maps verified entry
                      </span>
                    </dt>
                    <dd className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-[#0F1F3D] tabular-nums">
                        {CAMPUS_POS.lat}, {CAMPUS_POS.lng}
                      </span>
                      <button
                        type="button"
                        aria-label="Copy primary campus coordinates"
                        onClick={() =>
                          handleCopy(`${CAMPUS_POS.lat}, ${CAMPUS_POS.lng}`, 'coords')
                        }
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border border-[#CBD5E1] bg-white text-[#475569] hover:border-[#0F1F3D] hover:text-[#0F1F3D]"
                      >
                        {copiedField === 'coords' ? (
                          <Check className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </dd>
                  </div>

                  <div className="flex items-start justify-between gap-3 border-t border-[#E2E8F0] pt-3">
                    <dt className="text-xs text-[#475569]">
                      UDISE+ Geo-tag Reference
                      <span className="block text-[11px] text-[#64748B]">
                        Official record coordinate
                      </span>
                    </dt>
                    <dd className="font-mono text-xs font-medium text-[#475569] tabular-nums">
                      {UDISE_POS.lat}, {UDISE_POS.lng}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Prominent Get Directions CTA */}
            <div className="border border-[#0F1F3D]/15 bg-white p-6">
              <p className="text-xs text-[#475569]">
                Launch turn-by-turn navigation to the verified campus entrance on Google Maps.
              </p>
              <a
                href={SCHOOL_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#B47B2B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9C6820]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Interactive Map Column */}
          <div className="flex flex-col lg:col-span-7">
            {/* Clean Map Toolbar */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Map focus pin"
                className="flex flex-wrap gap-1 rounded-sm border border-[#CBD5E1] bg-white p-1"
              >
                {(
                  [
                    { id: 'campus', label: 'Campus Pin' },
                    { id: 'udise', label: 'UDISE+ Geo-tag' },
                    { id: 'both', label: 'View Both' },
                  ] as { id: MapFocusMode; label: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={focusMode === item.id}
                    onClick={() => {
                      setFocusMode(item.id);
                      if (item.id === 'campus') setActiveInfoPin('campus');
                      if (item.id === 'udise') setActiveInfoPin('udise');
                    }}
                    className={`cursor-pointer rounded-sm px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      focusMode === item.id
                        ? 'bg-[#0F1F3D] text-white'
                        : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F1F3D]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="flex gap-1 rounded-sm border border-[#CBD5E1] bg-white p-1">
                <button
                  type="button"
                  onClick={() => setMapTypeId('roadmap')}
                  className={`cursor-pointer rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                    mapTypeId === 'roadmap'
                      ? 'bg-[#0F1F3D] text-white'
                      : 'text-[#475569] hover:bg-[#F1F5F9]'
                  }`}
                >
                  Map
                </button>
                <button
                  type="button"
                  onClick={() => setMapTypeId('hybrid')}
                  className={`cursor-pointer rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                    mapTypeId === 'hybrid'
                      ? 'bg-[#0F1F3D] text-white'
                      : 'text-[#475569] hover:bg-[#F1F5F9]'
                  }`}
                >
                  Satellite
                </button>
              </div>
            </div>

            {/* Map Frame — explicit height prevents collapse */}
            <div className="relative h-[460px] w-full overflow-hidden border border-[#CBD5E1] bg-[#E8ECF4]">
              {!hasKey || quotaExceeded ? (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#F4F6FA] p-8 text-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#B47B2B]/40 bg-white text-[#B47B2B]">
                    <MapPin className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#0F1F3D]">
                    Interactive Map Temporarily Unavailable
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-[#475569]">
                    Use the direct Google Maps link below to view the campus pin at{' '}
                    <span className="font-mono text-xs text-[#0F1F3D] tabular-nums">
                      {CAMPUS_POS.lat}, {CAMPUS_POS.lng}
                    </span>{' '}
                    and get turn-by-turn directions.
                  </p>
                  <a
                    href={SCHOOL_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#0F1F3D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#182F59]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              ) : (
                <APIProvider apiKey={apiKey} language="en" region="IN">
                  <GoogleMap
                    defaultCenter={CAMPUS_POS}
                    defaultZoom={16}
                    mapId="DEMO_MAP_ID"
                    mapTypeId={mapTypeId}
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    gestureHandling="greedy"
                    disableDefaultUI={false}
                    className="h-full w-full"
                  >
                    <MapViewportController focusMode={focusMode} />

                    {/* Primary Campus Marker */}
                    <AdvancedMarker
                      position={CAMPUS_POS}
                      title="Upgraded +2 Project Kanya High School Pirtand"
                      onClick={() => setActiveInfoPin('campus')}
                    >
                      <Pin
                        background="#0F1F3D"
                        borderColor="#FFFFFF"
                        glyphColor="#EBD4AA"
                        scale={1.15}
                      />
                    </AdvancedMarker>

                    {/* UDISE+ Geo-tag Reference Marker */}
                    <AdvancedMarker
                      position={UDISE_POS}
                      title="UDISE+ Geo-tag Reference"
                      onClick={() => setActiveInfoPin('udise')}
                    >
                      <Pin
                        background="#B47B2B"
                        borderColor="#FFFFFF"
                        glyphColor="#FFFFFF"
                        scale={0.95}
                      />
                    </AdvancedMarker>

                    {activeInfoPin === 'campus' && (
                      <InfoWindow
                        position={CAMPUS_POS}
                        onCloseClick={() => setActiveInfoPin(null)}
                      >
                        <div className="max-w-[240px] p-1 text-[#0F1F3D]">
                          <p className="text-xs font-semibold tracking-wide text-[#9C6820] uppercase">
                            Primary Campus Pin
                          </p>
                          <p className="mt-1 font-serif text-sm font-semibold">
                            {SCHOOL_INFO.name}
                          </p>
                          <p className="mt-1 text-xs text-[#475569]">
                            {SCHOOL_INFO.addressLine}
                          </p>
                          <p className="mt-1.5 font-mono text-[11px] text-[#334155] tabular-nums">
                            {CAMPUS_POS.lat}, {CAMPUS_POS.lng}
                          </p>
                          <a
                            href={SCHOOL_INFO.directionsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#0F1F3D] underline"
                          >
                            <span>Get Directions</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        </div>
                      </InfoWindow>
                    )}

                    {activeInfoPin === 'udise' && (
                      <InfoWindow
                        position={UDISE_POS}
                        onCloseClick={() => setActiveInfoPin(null)}
                      >
                        <div className="max-w-[230px] p-1 text-[#0F1F3D]">
                          <p className="text-xs font-semibold tracking-wide text-[#9C6820] uppercase">
                            UDISE+ Geo-tag Reference
                          </p>
                          <p className="mt-1 text-xs text-[#334155]">
                            Recorded coordinate from {SCHOOL_INFO.udiseUpdatedLabel} for UDISE+{' '}
                            <span className="font-mono">{SCHOOL_INFO.udiseCode}</span>.
                          </p>
                          <p className="mt-1.5 font-mono text-[11px] text-[#334155] tabular-nums">
                            {UDISE_POS.lat}, {UDISE_POS.lng}
                          </p>
                        </div>
                      </InfoWindow>
                    )}
                  </GoogleMap>
                </APIProvider>
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
              <p>
                Navy pin: Campus location ({CAMPUS_POS.lat}, {CAMPUS_POS.lng}) · Gold pin: UDISE+ geo-tag ({UDISE_POS.lat}, {UDISE_POS.lng})
              </p>
              <a
                href={SCHOOL_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#0F1F3D] underline underline-offset-2 hover:text-[#9C6820]"
              >
                View full map
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
