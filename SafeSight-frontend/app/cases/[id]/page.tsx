'use client';

import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/navbar';
import Sidebar from '@/components/sidebar';
import { ProtectedRoute } from '@/components/protected-route';
import { Badge } from '@/components/ui/badge';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  User,
  Image as ImageIcon,
  Phone,
  Mail,
  AlertCircle,
  Share2,
 Printer,
} from 'lucide-react';

function CaseDetailsContent() {
  const router = useRouter();
  const params = useParams();
  const caseId = params.id;

  // Mock data - in a real app, fetch based on caseId
  const caseData = {
    id: caseId,
    name: 'John Smith',
    age: 42,
    gender: 'Male',
    status: 'active',
    image: '/placeholder.svg?height=400&width=300',
    lastSeen: {
      location: 'Downtown Area, Main Street',
      date: '2024-02-01T14:30:00',
      description: 'Last seen near the fountain in downtown area',
    },
    description:
      'John is a 42-year-old male, approximately 6 feet tall with brown hair and blue eyes. He has a distinctive scar on his left cheek and typically wears glasses.',
    contactPerson: {
      name: 'Mary Smith (Sister)',
      phone: '+1 (555) 123-4567',
      email: 'mary.smith@email.com',
    },
    timeline: [
      {
        date: '2024-02-01',
        type: 'missing',
        title: 'Person reported missing',
        description: 'John Smith reported missing by family members',
      },
      {
        date: '2024-02-02',
        type: 'sighting',
        title: 'Sighting reported',
        description: 'Possible sighting at Central Station around 10 AM',
      },
      {
        date: '2024-02-03',
        type: 'match',
        title: 'AI match found',
        description: 'High confidence facial recognition match (94%)',
      },
      {
        date: '2024-02-04',
        type: 'update',
        title: 'Case update',
        description: 'Authorities investigating leads in downtown area',
      },
    ],
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-red-500/20 text-red-500';
      case 'found':
        return 'bg-green-500/20 text-green-500';
      case 'resolved':
        return 'bg-blue-500/20 text-blue-500';
      default:
        return 'bg-gray-500/20 text-gray-500';
    }
  };

  const getTimelineIconColor = (type: string) => {
    switch (type) {
      case 'missing':
        return 'bg-red-500';
      case 'sighting':
        return 'bg-cyan-500';
      case 'match':
        return 'bg-green-500';
      case 'update':
        return 'bg-blue-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 p-6 md:p-8 overflow-auto">
          <div className="max-w-6xl mx-auto">
            {/* Back Button */}
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-primary hover:text-primary/80 font-medium mb-8 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>

            {/* Header with Image and Basic Info */}
            <div className="grid lg:grid-cols-3 gap-8 mb-8">
              {/* Image and Quick Info */}
              <div className="lg:col-span-1">
                <div className="rounded-xl overflow-hidden border border-border shadow-lg mb-6">
                  <img
                    src={caseData.image}
                    alt={caseData.name}
                    className="w-full h-96 object-cover"
                  />
                </div>

                {/* Contact Information */}
                <div className="bg-card rounded-xl border border-border p-6 space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground mb-2">
                      Contact Person
                    </p>
                    <p className="font-semibold text-foreground">{caseData.contactPerson.name}</p>
                  </div>

                  <div className="flex items-center gap-3 bg-secondary rounded-lg p-3">
                    <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                    <a
                      href={`tel:${caseData.contactPerson.phone}`}
                      className="text-sm text-primary hover:text-primary/80 transition truncate"
                    >
                      {caseData.contactPerson.phone}
                    </a>
                  </div>

                  <div className="flex items-center gap-3 bg-secondary rounded-lg p-3">
                    <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                    <a
                      href={`mailto:${caseData.contactPerson.email}`}
                      className="text-sm text-primary hover:text-primary/80 transition truncate"
                    >
                      {caseData.contactPerson.email}
                    </a>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-6">
                  <button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground py-2 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2">
                    <Share2 className="w-4 h-4" />
                    Share
                  </button>
                  <button className="flex-1 border border-border hover:bg-secondary text-foreground py-2 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2">
                    <Print className="w-4 h-4" />
                    Print
                  </button>
                </div>
              </div>

              {/* Main Details */}
              <div className="lg:col-span-2">
                {/* Header with Name and Status */}
                <div className="mb-6">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h1 className="text-4xl font-bold text-foreground mb-2">{caseData.name}</h1>
                      <div className="flex items-center gap-2">
                        <Badge className={`${getStatusColor(caseData.status)} border-0`}>
                          {caseData.status === 'active' && 'Active Case'}
                          {caseData.status === 'found' && 'Found'}
                          {caseData.status === 'resolved' && 'Resolved'}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Demographics */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-secondary rounded-lg p-4">
                      <p className="text-xs font-semibold text-muted-foreground mb-2">AGE</p>
                      <p className="text-2xl font-bold text-foreground">{caseData.age}</p>
                    </div>
                    <div className="bg-secondary rounded-lg p-4">
                      <p className="text-xs font-semibold text-muted-foreground mb-2">GENDER</p>
                      <p className="text-2xl font-bold text-foreground">{caseData.gender}</p>
                    </div>
                    <div className="bg-secondary rounded-lg p-4">
                      <p className="text-xs font-semibold text-muted-foreground mb-2">CASE ID</p>
                      <p className="text-sm font-bold text-foreground">#{caseId}</p>
                    </div>
                  </div>
                </div>

                {/* Last Seen Section */}
                <div className="bg-accent/10 border border-accent/20 rounded-xl p-6 mb-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-accent/20 p-3 rounded-lg flex-shrink-0">
                      <MapPin className="w-6 h-6 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h2 className="font-semibold text-foreground mb-2">Last Seen</h2>
                      <p className="text-foreground mb-2">{caseData.lastSeen.location}</p>
                      <p className="text-muted-foreground text-sm mb-3">
                        {new Date(caseData.lastSeen.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                      <p className="text-foreground text-sm">
                        {caseData.lastSeen.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="bg-card rounded-xl border border-border p-6">
                  <h2 className="font-semibold text-foreground mb-4">Description</h2>
                  <p className="text-muted-foreground leading-relaxed">{caseData.description}</p>
                </div>
              </div>
            </div>

            {/* Timeline Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Case Timeline</h2>

              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />

                {/* Timeline items */}
                <div className="space-y-6">
                  {caseData.timeline.map((item, index) => (
                    <div key={index} className="relative pl-20">
                      {/* Timeline dot */}
                      <div
                        className={`absolute left-0 top-1.5 w-12 h-12 rounded-full border-4 border-background flex items-center justify-center flex-shrink-0 ${getTimelineIconColor(item.type)}`}
                      >
                        <span className="text-white font-bold text-lg">
                          {item.type === 'missing' && '!'}
                          {item.type === 'sighting' && '👁'}
                          {item.type === 'match' && '✓'}
                          {item.type === 'update' && 'ℹ'}
                        </span>
                      </div>

                      {/* Timeline content */}
                      <div className="bg-card rounded-xl border border-border p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-foreground">{item.title}</h3>
                          <span className="text-xs font-medium text-muted-foreground">
                            {new Date(item.date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </span>
                        </div>
                        <p className="text-muted-foreground text-sm">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Additional Resources */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="font-semibold text-foreground mb-4">Resources & Tools</h2>
              <div className="grid md:grid-cols-3 gap-4">
                <Link
                  href="/map"
                  className="p-4 border border-border rounded-lg hover:border-primary hover:bg-secondary transition"
                >
                  <MapPin className="w-5 h-5 text-primary mb-2" />
                  <p className="font-medium text-sm text-foreground">View on Map</p>
                </Link>
                <a
                  href="#"
                  className="p-4 border border-border rounded-lg hover:border-primary hover:bg-secondary transition"
                >
                  <ImageIcon className="w-5 h-5 text-primary mb-2" />
                  <p className="font-medium text-sm text-foreground">View Gallery</p>
                </a>
                <a
                  href="#"
                  className="p-4 border border-border rounded-lg hover:border-primary hover:bg-secondary transition"
                >
                  <AlertCircle className="w-5 h-5 text-primary mb-2" />
                  <p className="font-medium text-sm text-foreground">Report Tip</p>
                </a>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default function CaseDetails() {
  return (
    <ProtectedRoute>
      <CaseDetailsContent />
    </ProtectedRoute>
  );
}
