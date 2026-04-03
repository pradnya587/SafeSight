'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/navbar';
import Sidebar from '@/components/sidebar';
import { ProtectedRoute } from '@/components/protected-route';
import { MapPin, Eye, MapPinX } from 'lucide-react';

function MapContent() {
  const [selectedMarker, setSelectedMarker] = useState<string | null>(null);

  const locations = [
    {
      id: '1',
      name: 'John Smith',
      type: 'missing',
      lat: 40.712776,
      lng: -74.005974,
      x: 45,
      y: 35,
      lastSeen: 'Downtown Area',
      date: '2 days ago',
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      type: 'sighting',
      lat: 40.758896,
      lng: -73.98513,
      x: 55,
      y: 40,
      location: 'Central Station',
      date: 'Today at 2:30 PM',
    },
    {
      id: '3',
      name: 'Michael Chen',
      type: 'missing',
      lat: 40.78026,
      lng: -73.959897,
      x: 60,
      y: 45,
      lastSeen: 'City Park',
      date: '1 week ago',
    },
    {
      id: '4',
      name: 'Emma Rodriguez',
      type: 'sighting',
      lat: 40.768045,
      lng: -73.981949,
      x: 52,
      y: 38,
      location: 'Mall District',
      date: 'Yesterday at 5:15 PM',
    },
    {
      id: '5',
      name: 'David Williams',
      type: 'missing',
      lat: 40.665418,
      lng: -73.931623,
      x: 70,
      y: 60,
      lastSeen: 'Harbor Area',
      date: '3 days ago',
    },
  ];

  const getMarkerColor = (type: string) => {
    return type === 'missing' ? '#ef4444' : '#06b6d4';
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 p-6 md:p-8 flex flex-col overflow-hidden">
          <div className="flex-1 flex flex-col gap-6 min-h-0">
            {/* Header */}
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Interactive Map</h1>
              <p className="text-muted-foreground">
                Real-time view of missing persons and sightings in your area
              </p>
            </div>

            {/* Main Content Grid */}
            <div className="flex-1 grid lg:grid-cols-4 gap-6 min-h-0">
              {/* Map Container */}
              <div className="lg:col-span-3 rounded-xl border border-border overflow-hidden bg-secondary">
                <svg
                  viewBox="0 0 800 600"
                  className="w-full h-full"
                  style={{ backgroundColor: '#1e293b' }}
                >
                  {/* Map Background */}
                  <defs>
                    <pattern
                      id="grid"
                      width="50"
                      height="50"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 50 0 L 0 0 0 50"
                        fill="none"
                        stroke="#374151"
                        strokeWidth="0.5"
                      />
                    </pattern>
                  </defs>

                  <rect width="800" height="600" fill="url(#grid)" />

                  {/* Grid streets */}
                  <line x1="100" y1="0" x2="100" y2="600" stroke="#2d3748" strokeWidth="1" />
                  <line x1="200" y1="0" x2="200" y2="600" stroke="#2d3748" strokeWidth="1" />
                  <line x1="300" y1="0" x2="300" y2="600" stroke="#2d3748" strokeWidth="1" />
                  <line x1="400" y1="0" x2="400" y2="600" stroke="#2d3748" strokeWidth="1" />
                  <line x1="500" y1="0" x2="500" y2="600" stroke="#2d3748" strokeWidth="1" />
                  <line x1="600" y1="0" x2="600" y2="600" stroke="#2d3748" strokeWidth="1" />
                  <line x1="700" y1="0" x2="700" y2="600" stroke="#2d3748" strokeWidth="1" />

                  <line x1="0" y1="100" x2="800" y2="100" stroke="#2d3748" strokeWidth="1" />
                  <line x1="0" y1="200" x2="800" y2="200" stroke="#2d3748" strokeWidth="1" />
                  <line x1="0" y1="300" x2="800" y2="300" stroke="#2d3748" strokeWidth="1" />
                  <line x1="0" y1="400" x2="800" y2="400" stroke="#2d3748" strokeWidth="1" />
                  <line x1="0" y1="500" x2="800" y2="500" stroke="#2d3748" strokeWidth="1" />

                  {/* Markers */}
                  {locations.map((location) => (
                    <g
                      key={location.id}
                      onClick={() => setSelectedMarker(location.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      {/* Pulse effect for selected */}
                      {selectedMarker === location.id && (
                        <circle
                          cx={location.x * 8}
                          cy={location.y * 8}
                          r="25"
                          fill={getMarkerColor(location.type)}
                          opacity="0.2"
                          style={{
                            animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                          }}
                        />
                      )}

                      {/* Marker circle */}
                      <circle
                        cx={location.x * 8}
                        cy={location.y * 8}
                        r="12"
                        fill={getMarkerColor(location.type)}
                        stroke="white"
                        strokeWidth="2"
                        style={{
                          filter: selectedMarker === location.id ? 'drop-shadow(0 0 8px rgba(255,255,255,0.5))' : 'none',
                          transition: 'all 200ms',
                        }}
                      />

                      {/* Icon inside marker */}
                      <text
                        x={location.x * 8}
                        y={location.y * 8 + 5}
                        textAnchor="middle"
                        fontSize="16"
                        fill="white"
                        fontWeight="bold"
                        pointerEvents="none"
                      >
                        {location.type === 'missing' ? '?' : '✓'}
                      </text>
                    </g>
                  ))}

                  {/* Add CSS animation */}
                  <style>{`
                    @keyframes pulse {
                      0%, 100% { opacity: 0.2; }
                      50% { opacity: 0; }
                    }
                  `}</style>
                </svg>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1 flex flex-col gap-4 min-h-0">
                {/* Legend */}
                <div className="bg-card rounded-xl border border-border p-4">
                  <h3 className="font-semibold text-foreground text-sm mb-4">Legend</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <span className="text-xs text-muted-foreground">Missing Person</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-accent" />
                      <span className="text-xs text-muted-foreground">Sighting Report</span>
                    </div>
                  </div>
                </div>

                {/* Selected Marker Details */}
                <div className="bg-card rounded-xl border border-border p-4 flex-1 min-h-0 overflow-auto">
                  {selectedMarker ? (
                    (() => {
                      const marker = locations.find((m) => m.id === selectedMarker);
                      if (!marker) return null;

                      return (
                        <div>
                          <div className="flex items-start gap-2 mb-4">
                            <div
                              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-white font-bold text-sm"
                              style={{
                                backgroundColor: getMarkerColor(marker.type),
                              }}
                            >
                              {marker.type === 'missing' ? '?' : '✓'}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-foreground text-sm truncate">
                                {marker.name}
                              </h4>
                              <p className="text-xs text-muted-foreground mt-1">
                                {marker.type === 'missing'
                                  ? `Last seen: ${marker.lastSeen}`
                                  : `Sighting: ${marker.location}`}
                              </p>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="bg-secondary/50 rounded-lg p-3">
                              <p className="text-xs text-muted-foreground mb-1">Status</p>
                              <p className="text-sm font-medium text-foreground capitalize">
                                {marker.type === 'missing'
                                  ? 'Missing Person'
                                  : 'Sighting Reported'}
                              </p>
                            </div>

                            <div className="bg-secondary/50 rounded-lg p-3">
                              <p className="text-xs text-muted-foreground mb-1">Date</p>
                              <p className="text-sm font-medium text-foreground">
                                {marker.date}
                              </p>
                            </div>

                            <Link
                              href={`/cases/${marker.id}`}
                              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-2 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2 mt-4"
                            >
                              <Eye className="w-4 h-4" />
                              View Details
                            </Link>
                          </div>
                        </div>
                      );
                    })()
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-center">
                      <MapPin className="w-12 h-12 text-muted-foreground mb-4 opacity-30" />
                      <p className="text-sm text-muted-foreground">
                        Click a marker to view details
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default function Map() {
  return (
    <ProtectedRoute>
      <MapContent />
    </ProtectedRoute>
  );
}
