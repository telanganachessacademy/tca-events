"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Trophy,
  Calendar,
  MapPin,
  ExternalLink,
  Search,
  Award,
  GraduationCap,
} from "lucide-react";

export interface ChessResultItem {
  id: string;
  title: string;
  tournamentDate: string;
  category: string;
  district: string;
  resultsUrl: string;
  description?: string | null;
}

export default function ResultsPage() {
  const [results, setResults] = useState<ChessResultItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function loadResults() {
      try {
        setLoading(true);
        const res = await fetch("/api/results", { cache: "no-store" });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Unable to load tournament results.");
          setResults([]);
        } else {
          setError(null);
          setResults(data.results || []);
        }
      } catch {
        setError("Failed to connect to the server.");
      } finally {
        setLoading(false);
      }
    }
    loadResults();
  }, []);

  const filteredResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return results;
    return results.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.district.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        (r.description && r.description.toLowerCase().includes(q))
    );
  }, [results, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
              <Award className="w-8 h-8 text-amber-500" />
              Tournament Results
            </h1>
            <p className="text-slate-600 text-sm sm:text-base mt-1">
              Official pairings, standings, and final crosstables hosted on
              Chess-Results.com.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/">
              <Button variant="outline" className="bg-white font-semibold rounded-xl">
                <Trophy className="w-4 h-4 mr-2 text-blue-600" />
                TOURNAMENTS
              </Button>
            </Link>
            <Link href="/results">
              <Button className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold rounded-xl shadow-sm">
                <Award className="w-4 h-4 mr-2" />
                CHESS RESULTS
              </Button>
            </Link>
            <a
              href="https://chess-results.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl">
                Open Chess-Results.com
                <ExternalLink className="w-4 h-4 ml-1.5" />
              </Button>
            </a>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <Input
              placeholder="Search results by tournament name or district..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Results List */}
        {loading ? (
          <div className="grid md:grid-cols-2 gap-5">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-40 bg-white rounded-2xl border border-slate-200 animate-pulse"
              />
            ))}
          </div>
        ) : error ? (
          <div className="bg-white border border-amber-200 rounded-2xl p-10 text-center max-w-xl mx-auto">
            <Trophy className="w-12 h-12 text-amber-500 mx-auto mb-3" />
            <p className="text-slate-700 font-medium">{error}</p>
          </div>
        ) : filteredResults.length === 0 ? (
          <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center max-w-xl mx-auto">
            <Trophy className="w-12 h-12 text-amber-500 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              No Tournament Results Posted Yet
            </h3>
            <p className="text-slate-600 text-sm mb-6">
              {results.length === 0
                ? "Tournament Chess-Results.com links added from the Admin Panel will appear here."
                : "No results match your search query."}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="https://chess-results.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  Open Chess-Results.com
                  <ExternalLink className="w-4 h-4 ml-1.5" />
                </Button>
              </a>
              {results.length === 0 && (
                <Link href="/admin">
                  <Button className="bg-slate-900 hover:bg-slate-800 text-white">
                    Post Results in Admin Panel
                  </Button>
                </Link>
              )}
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-5">
            {filteredResults.map((r) => (
              <Card
                key={r.id}
                className="bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-200"
              >
                <CardContent className="p-6 flex flex-col justify-between h-full space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className="bg-amber-100 text-amber-900 capitalize">
                        {r.category.replace("-", " ")}
                      </Badge>
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-blue-600" />
                        {r.district}
                      </span>
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-blue-600" />
                        {new Date(r.tournamentDate).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>

                    <h2 className="text-xl font-bold text-slate-900">
                      {r.title}
                    </h2>

                    {r.description && (
                      <p className="text-sm text-slate-600">{r.description}</p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500 truncate max-w-[200px]">
                      {r.resultsUrl}
                    </span>
                    <a
                      href={r.resultsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                        View Chess-Results
                        <ExternalLink className="w-4 h-4 ml-1.5" />
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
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
                Train With FIDE-Rated Coaches All Year Round
              </h3>
              <p className="text-blue-100 text-sm max-w-2xl">
                Prepare for your next tournament with our structured Online &amp;
                Offline Chess Training programs.
              </p>
            </div>
          </div>
          <Link href="/courses" className="flex-shrink-0">
            <Button className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold">
              Explore Courses
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
