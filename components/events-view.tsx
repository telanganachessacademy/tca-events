"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Calendar,
  Clock,
  MapPin,
  Trophy,
  Search,
  Users,
  Timer,
  Layers,
  ExternalLink,
  Phone,
  Sparkles,
  GraduationCap,
  Award,
} from "lucide-react";

export interface Tournament {
  id: string;
  title: string;
  category: string;
  status: string;
  date: string;
  endDate?: string | null;
  time: string;
  location: string;
  district: string;
  prizePool: string;
  entryFee: string;
  timeControl?: string | null;
  rounds?: number | null;
  participants?: string | null;
  registrationLink?: string | null;
  contactPhone?: string | null;
  description: string;
  imageUrl: string;
  featured: boolean;
}

const CATEGORIES = [
  { id: "all", label: "All Formats" },
  { id: "classical", label: "Classical" },
  { id: "rapid", label: "Rapid" },
  { id: "blitz", label: "Blitz" },
  { id: "fide-rated", label: "FIDE Rated" },
  { id: "youth", label: "Youth / Age Group" },
  { id: "workshop", label: "Workshop" },
];

const STATUSES = [
  { id: "all", label: "All Status" },
  { id: "upcoming", label: "Upcoming" },
  { id: "ongoing", label: "Ongoing" },
  { id: "closed", label: "Closed" },
];

function isTournamentClosed(t: Tournament): boolean {
  if (t.status === "completed" || t.status === "closed") return true;
  const endStr = t.endDate || t.date;
  if (!endStr) return false;
  const endDay = new Date(endStr);
  const now = new Date();
  const endMidnight = new Date(
    endDay.getUTCFullYear(),
    endDay.getUTCMonth(),
    endDay.getUTCDate()
  );
  const todayMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );
  return endMidnight < todayMidnight;
}

function getEffectiveStatus(t: Tournament): string {
  return isTournamentClosed(t) ? "closed" : t.status;
}

export function EventsView() {
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedTournament, setSelectedTournament] =
    useState<Tournament | null>(null);

  useEffect(() => {
    async function loadEvents() {
      try {
        setLoading(true);
        const res = await fetch("/api/events", { cache: "no-store" });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Unable to load tournaments.");
          setTournaments([]);
        } else {
          setError(null);
          setTournaments(data.tournaments || []);
        }
      } catch {
        setError("Failed to connect to the server.");
      } finally {
        setLoading(false);
      }
    }
    loadEvents();
  }, []);

  const filteredTournaments = useMemo(() => {
    const filtered = tournaments.filter((t) => {
      const effectiveStatus = getEffectiveStatus(t);
      const matchesCategory =
        selectedCategory === "all" || t.category === selectedCategory;
      const matchesStatus =
        selectedStatus === "all" || effectiveStatus === selectedStatus;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.location.toLowerCase().includes(q) ||
        t.district.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q);
      return matchesCategory && matchesStatus && matchesSearch;
    });

    // Keep active tournaments above closed ones
    return filtered.sort((a, b) => {
      const aClosed = isTournamentClosed(a);
      const bClosed = isTournamentClosed(b);
      if (aClosed !== bClosed) return aClosed ? 1 : -1;

      if (!aClosed) {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      }
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  }, [tournaments, selectedCategory, selectedStatus, searchQuery]);

  const statusBadgeClass = (status: string) => {
    switch (status) {
      case "ongoing":
        return "bg-emerald-500 text-white";
      case "closed":
      case "completed":
        return "bg-slate-600 text-white";
      default:
        return "bg-blue-600 text-white";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* Page Title & Quick Info (No Hero Section) */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-3">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                TCA Events &amp; Tournaments
              </h1>
              <p className="text-slate-600 text-sm sm:text-base mt-1">
                Upcoming FIDE-rated, State, District, Rapid &amp; Blitz events
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-sm">
                  <Trophy className="w-4 h-4 mr-2" />
                  TOURNAMENTS
                </Button>
              </Link>
              <Link href="/results">
                <Button className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold rounded-xl shadow-sm">
                  <Award className="w-4 h-4 mr-2" />
                  CHESS RESULTS
                </Button>
              </Link>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-xl px-4 py-2 text-xs sm:text-sm text-blue-900">
            <GraduationCap className="w-4 h-4 text-blue-600 flex-shrink-0" />
            <span>
              We also provide{" "}
              <strong> Online &amp; Offline Chess Training</strong> —{" "}
              <Link href="/courses" className="text-blue-700 font-semibold underline">
                Courses
              </Link>
            </span>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <Input
                placeholder="Search by tournament name, venue, or district..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {STATUSES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSelectedStatus(s.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    selectedStatus === s.id
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  selectedCategory === cat.id
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-blue-50 text-blue-800 hover:bg-blue-100"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-96 bg-white rounded-2xl border border-slate-200 animate-pulse"
              />
            ))}
          </div>
        ) : error ? (
          <div className="bg-white border border-amber-200 rounded-2xl p-10 text-center max-w-xl mx-auto">
            <Trophy className="w-12 h-12 text-amber-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              Database Connection Pending
            </h3>
            <p className="text-slate-600 text-sm mb-4">{error}</p>
            <p className="text-xs text-slate-500">
              Make sure <code className="bg-slate-100 px-1.5 py-0.5 rounded">DATABASE_URL</code> is set in <code className="bg-slate-100 px-1.5 py-0.5 rounded">.env</code> and <code className="bg-slate-100 px-1.5 py-0.5 rounded">npx prisma db push</code> has been run.
            </p>
          </div>
        ) : filteredTournaments.length === 0 ? (
          <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center max-w-xl mx-auto">
            <Sparkles className="w-12 h-12 text-amber-500 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              No Tournaments Found
            </h3>
            <p className="text-slate-600 text-sm mb-6">
              {tournaments.length === 0
                ? "No tournaments have been posted yet. Log in to the Admin Panel to publish your first tournament!"
                : "Try clearing your search or category filters."}
            </p>
            {tournaments.length === 0 && (
              <Link href="/admin">
                <Button className="bg-slate-900 hover:bg-slate-800 text-white">
                  Go to Admin Panel
                </Button>
              </Link>
            )}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTournaments.map((t) => {
              const effectiveStatus = getEffectiveStatus(t);
              const closed = effectiveStatus === "closed";
              return (
              <Card
                key={t.id}
                className={`group overflow-hidden bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col ${
                  closed ? "opacity-80" : ""
                }`}
              >
                <div className="relative h-52 w-full bg-slate-900 overflow-hidden">
                  <Image
                    src={t.imageUrl || "/chess-tournament.png"}
                    alt={t.title}
                    fill
                    className={`object-cover group-hover:scale-105 transition-transform duration-500 ${
                      closed ? "grayscale-[35%]" : ""
                    }`}
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <Badge className="bg-amber-500 text-slate-950 font-semibold capitalize">
                      {t.category.replace("-", " ")}
                    </Badge>
                    <Badge className={`capitalize ${statusBadgeClass(effectiveStatus)}`}>
                      {effectiveStatus}
                    </Badge>
                  </div>
                  {t.featured && !closed && (
                    <Badge className="absolute top-3 right-3 bg-purple-600 text-white">
                      Featured
                    </Badge>
                  )}
                </div>

                <CardContent className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <h2 className="text-xl font-bold text-slate-900 line-clamp-2">
                      {t.title}
                    </h2>
                    <p className="text-sm text-slate-600 line-clamp-2">
                      {t.description}
                    </p>

                    <div className="space-y-2 text-sm text-slate-700 pt-1">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <span>
                          {new Date(t.date).toLocaleDateString("en-IN", {
                            weekday: "short",
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                          {t.endDate &&
                            ` - ${new Date(t.endDate).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                            })}`}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <span>{t.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <span className="line-clamp-1">
                          {t.location}, {t.district}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 space-y-3">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-2">
                        <span className="text-emerald-700 block">Prize Pool</span>
                        <span className="font-bold text-emerald-900 text-sm">
                          {t.prizePool}
                        </span>
                      </div>
                      <div className="bg-blue-50 border border-blue-100 rounded-lg p-2">
                        <span className="text-blue-700 block">Entry Fee</span>
                        <span className="font-bold text-blue-900 text-sm">
                          {t.entryFee}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => setSelectedTournament(t)}
                      >
                        View Details
                      </Button>
                      {closed ? (
                        <Button
                          disabled
                          className="flex-1 bg-slate-200 text-slate-600 cursor-not-allowed"
                        >
                          Closed
                        </Button>
                      ) : t.registrationLink ? (
                        <a
                          href={t.registrationLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1"
                        >
                          <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                            Register <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
                          </Button>
                        </a>
                      ) : (
                        <Link href="/contact" className="flex-1">
                          <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                            Inquire
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
              );
            })}
          </div>
        )}

        {/* Year-Round Chess Training Banner */}
        <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center flex-shrink-0">
              <GraduationCap className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1">
                Looking for Professional Chess Coaching?
              </h3>
              <p className="text-blue-100 text-sm max-w-2xl">
                Alongside our tournaments, we provide year-round Online &amp; Offline
                Chess Training by FIDE-rated coaches for Beginners, Intermediate,
                and Advanced tournament players.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <Link href="/courses">
              <Button className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold">
                Explore Courses
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                className="bg-white/10 border-white/25 text-white hover:bg-white/20"
              >
                Book Free Demo
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Tournament Details Modal */}
      <Dialog
        open={Boolean(selectedTournament)}
        onOpenChange={(open) => !open && setSelectedTournament(null)}
      >
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedTournament && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap gap-2 mb-2">
                  <Badge className="bg-amber-500 text-slate-950 capitalize">
                    {selectedTournament.category.replace("-", " ")}
                  </Badge>
                  <Badge
                    className={`capitalize ${statusBadgeClass(
                      getEffectiveStatus(selectedTournament)
                    )}`}
                  >
                    {getEffectiveStatus(selectedTournament)}
                  </Badge>
                </div>
                <DialogTitle className="text-2xl font-bold">
                  {selectedTournament.title}
                </DialogTitle>
                <DialogDescription>
                  {selectedTournament.location}, {selectedTournament.district}
                </DialogDescription>
              </DialogHeader>

              <div className="relative h-60 w-full rounded-xl overflow-hidden bg-slate-900 my-2">
                <Image
                  src={selectedTournament.imageUrl || "/chess-tournament.png"}
                  alt={selectedTournament.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm my-3">
                <div className="bg-slate-50 p-3 rounded-xl border">
                  <span className="text-slate-500 text-xs block">Date</span>
                  <span className="font-semibold">
                    {new Date(selectedTournament.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border">
                  <span className="text-slate-500 text-xs block">Time</span>
                  <span className="font-semibold">{selectedTournament.time}</span>
                </div>
                <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-100">
                  <span className="text-emerald-700 text-xs block">Prize Pool</span>
                  <span className="font-bold text-emerald-900">
                    {selectedTournament.prizePool}
                  </span>
                </div>
                <div className="bg-blue-50 p-3 rounded-xl border border-blue-100">
                  <span className="text-blue-700 text-xs block">Entry Fee</span>
                  <span className="font-bold text-blue-900">
                    {selectedTournament.entryFee}
                  </span>
                </div>
                {selectedTournament.timeControl && (
                  <div className="bg-slate-50 p-3 rounded-xl border">
                    <span className="text-slate-500 text-xs flex items-center gap-1">
                      <Timer className="w-3 h-3" /> Time Control
                    </span>
                    <span className="font-semibold">
                      {selectedTournament.timeControl}
                    </span>
                  </div>
                )}
                {selectedTournament.rounds && (
                  <div className="bg-slate-50 p-3 rounded-xl border">
                    <span className="text-slate-500 text-xs flex items-center gap-1">
                      <Layers className="w-3 h-3" /> Rounds
                    </span>
                    <span className="font-semibold">
                      {selectedTournament.rounds} Rounds
                    </span>
                  </div>
                )}
                {selectedTournament.participants && (
                  <div className="bg-slate-50 p-3 rounded-xl border">
                    <span className="text-slate-500 text-xs flex items-center gap-1">
                      <Users className="w-3 h-3" /> Capacity
                    </span>
                    <span className="font-semibold">
                      {selectedTournament.participants}
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-2 text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                <h4 className="font-bold text-slate-900">About Tournament</h4>
                <p>{selectedTournament.description}</p>
              </div>

              {selectedTournament.contactPhone && (
                <div className="flex items-center gap-2 text-sm text-slate-700 bg-slate-50 p-3 rounded-xl border mt-2">
                  <Phone className="w-4 h-4 text-blue-600" />
                  <span>
                    Tournament Contact:{" "}
                    <strong>{selectedTournament.contactPhone}</strong>
                  </span>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-4">
                {isTournamentClosed(selectedTournament) ? (
                  <Button
                    disabled
                    className="bg-slate-200 text-slate-600 cursor-not-allowed"
                  >
                    Registration Closed
                  </Button>
                ) : selectedTournament.registrationLink ? (
                  <a
                    href={selectedTournament.registrationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                      Register Now <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </a>
                ) : (
                  <Link href="/contact">
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                      Contact Organizer
                    </Button>
                  </Link>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
