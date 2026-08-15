'use client';

import React, { useState } from 'react';
import { 
  Film, 
  Sparkles, 
  ExternalLink, 
  Search
} from 'lucide-react';
import { ComparableFilm } from '@/types/cinematch';

export default function SimilarFilmsView() {
  const [search, setSearch] = useState('');
  const [filterGenre, setFilterGenre] = useState('all');

  const allComps: ComparableFilm[] = [
    {
      id: 'comp-1',
      title: 'Ex Machina',
      year: 2014,
      genre: 'Psychological Sci-Fi',
      budget: '$15M',
      boxOfficeOrStreamingMetrics: '$38.3M Theatrical (2.55x) + Academy Award Winner',
      whyComparable: 'Intimate single-location power dynamic between human observer and emerging synthetic consciousness.',
      relevantThemes: ['AI Ethics', 'Creator Hubris', 'Deception', 'Turing Test Stakes'],
      keyTakeaway: 'Proved that cerebral, dialogue-driven technological dilemmas achieve critical acclaim and sustainable equity return.',
      sourceCitations: [
        {
          id: 'src-c1',
          title: 'Box Office Mojo: Ex Machina Performance',
          publisher: 'Box Office Mojo',
          url: 'https://www.boxofficemojo.com/title/tt0470752/',
          topic: 'Box Office Performance',
          finding: 'Achieved multi-territorial profitability through targeted platform release strategy.',
          type: 'Box Office'
        }
      ]
    },
    {
      id: 'comp-2',
      title: 'Leave the World Behind',
      year: 2023,
      genre: 'Psychological Thriller',
      budget: '$25M',
      boxOfficeOrStreamingMetrics: '143M+ Views in First 90 Days (Top 5 All-Time Netflix Thriller)',
      whyComparable: 'High-concept breakdown of societal communication systems and pervasive technological vulnerability.',
      relevantThemes: ['Technological Dread', 'Information Asymmetry', 'Social Paranoia'],
      keyTakeaway: 'Demonstrated massive global appetite for existential technological uncertainty anchored in grounded family dynamics.',
      sourceCitations: [
        {
          id: 'src-c2',
          title: 'Variety: Netflix All-Time Streaming Feature Films',
          publisher: 'Variety',
          url: 'https://variety.com/2024/digital/news/netflix-all-time-popular-movies-shows-1236040854/',
          topic: 'Streaming Analytics',
          finding: 'Led global streaming metrics for 8 consecutive weeks.',
          type: 'Industry News'
        }
      ]
    },
    {
      id: 'comp-3',
      title: 'Minority Report',
      year: 2002,
      genre: 'Sci-Fi / Neo-Noir Thriller',
      budget: '$102M',
      boxOfficeOrStreamingMetrics: '$358.4M Worldwide Box Office',
      whyComparable: 'Foundational cinematic exploration of predictive homicide systems, algorithmic determinism, and institutional fallibility.',
      relevantThemes: ['Predictive Surveillance', 'Pre-Crime Justice', 'Moral Agency', 'Systemic Corruption'],
      keyTakeaway: 'Established timeless commercial resonance of predictive justice narratives; modern indie audiences seek intimate, grounded reimaginings.',
      sourceCitations: [
        {
          id: 'src-c3',
          title: 'The Numbers: Minority Report Worldwide Theatrical Records',
          publisher: 'The Numbers',
          url: 'https://www.the-numbers.com/movie/Minority-Report#tab=summary',
          topic: 'Box Office',
          finding: 'Demonstrated exceptional cross-quadrant longevity.',
          type: 'Box Office'
        }
      ]
    },
    {
      id: 'comp-4',
      title: 'The Night Of',
      year: 2016,
      genre: 'Crime Drama / Neo-Noir',
      budget: '$30M (Mini-series)',
      boxOfficeOrStreamingMetrics: 'Multiple Emmy Wins, 95% Rotten Tomatoes Critics Score',
      whyComparable: 'Deep cultural specificity in urban milieu, claustrophobic judicial system pressures, and the moral transformation of an innocent university student.',
      relevantThemes: ['Institutional Flaws', 'Loss of Innocence', 'Cultural Identity', 'Claustrophobia'],
      keyTakeaway: 'Proved that nuanced South Asian lead characters in high-stakes crime narratives generate immense international prestige and viewer engagement.',
      sourceCitations: [
        {
          id: 'src-c4',
          title: 'The Hollywood Reporter: The Night Of Critical Reception',
          publisher: 'The Hollywood Reporter',
          url: 'https://www.hollywoodreporter.com/c/tv/',
          topic: 'Reviews',
          finding: 'Celebrated for unflinching cultural authenticity and psychological tension.',
          type: 'Reviews'
        }
      ]
    }
  ];

  const filtered = allComps.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || 
      c.whyComparable.toLowerCase().includes(search.toLowerCase()) ||
      c.relevantThemes.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchGenre = filterGenre === 'all' || c.genre.toLowerCase().includes(filterGenre.toLowerCase());
    return matchSearch && matchGenre;
  });

  return (
    <div id="similar-films-view" className="space-y-8 animate-fadeIn text-slate-100">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-2xl relative overflow-hidden">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151928] border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
            <Film className="w-3.5 h-3.5" />
            <span>Comparative Cinema Intelligence</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Similar Films & Thematic Comps
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
            Compare development concepts against historical box-office benchmarks, ROI multipliers, and narrative structural precedents.
          </p>
        </div>

        {/* Search / Filter */}
        <div className="flex items-center gap-3">
          <div className="relative w-64">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
            <input 
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Filter comps by theme..."
              className="w-full pl-9 pr-3 py-2 bg-[#121622] border border-[#202738] rounded-2xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>
      </div>

      {/* COMPS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((comp) => (
          <div 
            key={comp.id}
            className="p-7 rounded-3xl bg-[#0e111a] border border-[#1e2436] hover:border-indigo-500/50 shadow-xl transition-all flex flex-col justify-between space-y-5"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                <span className="font-bold text-indigo-400">{comp.genre}</span>
                <span className="font-mono">{comp.year}</span>
              </div>

              <h3 className="text-2xl font-bold text-white">{comp.title}</h3>

              <div className="mt-3 p-3.5 rounded-2xl bg-[#121622] border border-[#202738] text-xs font-mono space-y-1.5 text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-500">Budget:</span>
                  <span className="font-semibold">{comp.budget || 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Box Office / SVOD:</span>
                  <span className="text-emerald-400 font-bold">{comp.boxOfficeOrStreamingMetrics}</span>
                </div>
              </div>

              <div className="mt-4 space-y-1.5">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Why Comparable:</span>
                <p className="text-xs text-slate-300 leading-relaxed">{comp.whyComparable}</p>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {comp.relevantThemes.map((theme, idx) => (
                  <span key={idx} className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#151928] text-indigo-300 border border-indigo-500/30">
                    {theme}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#1a1f2e] space-y-3">
              <div className="p-3.5 rounded-2xl bg-[#121622] border border-[#202738] text-xs text-slate-300 space-y-1">
                <span className="text-[10px] font-bold uppercase text-indigo-400 block">Key Studio Takeaway:</span>
                <p className="text-xs leading-relaxed">{comp.keyTakeaway}</p>
              </div>

              {comp.sourceCitations?.[0] && (
                <a
                  href={comp.sourceCitations[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold text-slate-400 hover:text-indigo-400 flex items-center gap-1.5 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{comp.sourceCitations[0].title} ({comp.sourceCitations[0].publisher})</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* WHAT CINEMATCH LEARNS SYNTHESIS BOX */}
      <section className="p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span>Studio Comp Synthesis Guidelines</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300 leading-relaxed">
          <div className="p-4 rounded-2xl bg-[#121622] border border-[#202738] space-y-1">
            <span className="font-bold text-white block">1. Budget Containment Advantage</span>
            <p className="text-slate-400">Contained psychological sci-fi with tightly limited primary set-pieces delivers higher net ROI multiples than bloated VFX tentpoles.</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#121622] border border-[#202738] space-y-1">
            <span className="font-bold text-white block">2. Cultural Crossover Velocity</span>
            <p className="text-slate-400">Authentic regional specificity combined with universally understood moral stakes expands both prestige festival pre-sales and global SVOD licenses.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

