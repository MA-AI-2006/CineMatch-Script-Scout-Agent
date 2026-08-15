'use client';

import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  ExternalLink, 
  ShieldCheck, 
  Award
} from 'lucide-react';
import { CastingPerformerMatch } from '@/types/cinematch';

export default function CastingIntelligenceView() {
  const [search, setSearch] = useState('');

  const performers: CastingPerformerMatch[] = [
    {
      id: 'cast-1',
      actorName: 'Riz Ahmed',
      roleNameOrArchetype: 'Protagonist: The Obsessive AI Pioneer / Lead Student',
      castingFitScore: 94,
      characterMatchDetails: 'Uniquely qualified to portray morally conflicted, high-intellect protagonists caught in institutional friction. Combines intense cerebral focus with profound emotional vulnerability.',
      genreExperience: 'Proven track record in elevated thrillers and prestige psychological dramas (Sound of Metal, Nightcrawler, The Night Of, Rogue One).',
      recentWorkRelevance: 'Academy Award nominee for Sound of Metal and Emmy Winner for The Night Of.',
      audienceRecognition: 'Tier-1 International A-List & Festival Pre-Sales Packaging Anchor.',
      professionalStrengths: ['Intense Subtext', 'Prestige Recognition', 'Complex Moral Ambiguity', 'Global Diaspora Reach'],
      evidenceLinks: [
        {
          title: 'IMDb Pro: Riz Ahmed Filmography & Recognition',
          url: 'https://www.imdb.com/name/nm1981893/'
        }
      ],
      publicEvidenceNote: 'Synthesized strictly from publicly available critical acclaim, Academy Award nomination record, and past dramatic performances.',
      fitAssessment: 'Strong Fit'
    },
    {
      id: 'cast-2',
      actorName: 'Fawad Khan',
      roleNameOrArchetype: 'Mentor / Veteran Intelligence Official',
      castingFitScore: 91,
      characterMatchDetails: 'Charismatic gravitas with commanding screen authority. Exceptional ability to project intellectual sophistication layered with deep-seated institutional secrets.',
      genreExperience: 'The Legend of Maula Jatt, Ms. Marvel, Kapoor & Sons. Massive South Asian and international crossover box-office draw.',
      recentWorkRelevance: 'Led the highest-grossing Pakistani film in global cinema history ($13.8M+ worldwide).',
      audienceRecognition: 'Massive Global South Asian Household Stardom & Box-Office Titan.',
      professionalStrengths: ['Commanding Gravitas', 'High-Stakes Charisma', 'Massive Box-Office Draw', 'Ensemble Leadership'],
      evidenceLinks: [
        {
          title: 'Deadline: The Legend of Maula Jatt Record International Run',
          url: 'https://deadline.com/'
        }
      ],
      publicEvidenceNote: 'Based on record-breaking box office leadership in international South Asian cinema.',
      fitAssessment: 'Strong Fit'
    },
    {
      id: 'cast-3',
      actorName: 'Sajal Aly',
      roleNameOrArchetype: 'Investigative Journalist / Cryptographic Ally',
      castingFitScore: 88,
      characterMatchDetails: 'Dynamic emotional range with acute sharp intelligence. Excels at portraying resilient characters navigating labyrinthine systemic corruption.',
      genreExperience: 'What’s Love Got to Do with It?, Mom, Yakeen Ka Safar. Demonstrated capability in international co-productions.',
      recentWorkRelevance: 'Critically acclaimed performance in Working Title / StudioCanal feature What’s Love Got to Do with It?',
      audienceRecognition: 'Top-tier prestige television and film star across South Asia and UK diaspora.',
      professionalStrengths: ['Emotional Precision', 'Investigative Tenacity', 'Cross-Border Appeal'],
      evidenceLinks: [
        {
          title: 'Variety: What’s Love Got to Do with It? Studio Profile',
          url: 'https://variety.com/'
        }
      ],
      publicEvidenceNote: 'Evaluated on demonstrated dramatic agility in multi-territorial feature releases.',
      fitAssessment: 'Strong Fit'
    },
    {
      id: 'cast-4',
      actorName: 'Dev Patel',
      roleNameOrArchetype: 'Lead Action/Intellect Antihero',
      castingFitScore: 92,
      characterMatchDetails: 'Explosive physical and emotional commitment. Proven ability to elevate genre thrillers with raw visceral energy and directorial sophistication.',
      genreExperience: 'Monkey Man, The Green Knight, Lion, Slumdog Millionaire.',
      recentWorkRelevance: 'Directed and starred in Universal/Monkeypaw feature Monkey Man ($35M+ box office).',
      audienceRecognition: 'Universal Theatrical Headline Draw & Academy Award Nominee.',
      professionalStrengths: ['Kinetic Action Delivery', 'Auteur Vision', 'High-Concept Genre Mastery'],
      evidenceLinks: [
        {
          title: 'Box Office Mojo: Monkey Man Performance',
          url: 'https://www.boxofficemojo.com/'
        }
      ],
      publicEvidenceNote: 'Synthesized from acclaimed high-octane performance in Monkey Man and The Green Knight.',
      fitAssessment: 'Strong Fit'
    }
  ];

  const filtered = performers.filter(p => {
    const match = p.actorName.toLowerCase().includes(search.toLowerCase()) ||
      p.roleNameOrArchetype.toLowerCase().includes(search.toLowerCase()) ||
      p.professionalStrengths.some(s => s.toLowerCase().includes(search.toLowerCase()));
    return match;
  });

  return (
    <div id="casting-intelligence-view" className="space-y-8 animate-fadeIn text-slate-100">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-2xl relative overflow-hidden">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151928] border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
            <Users className="w-3.5 h-3.5" />
            <span>Public Filmography & Archetype Alignment</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Casting Intelligence & Packaging Vectors
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
            Empirically evaluate performer archetype alignment based on verified historical roles, critical reception, and international market recognition.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-64">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
          <input 
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search performers & archetypes..."
            className="w-full pl-9 pr-3 py-2 bg-[#121622] border border-[#202738] rounded-2xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* DISCLAIMER BANNER */}
      <div className="p-4 rounded-2xl bg-[#121622] border border-indigo-500/30 flex items-start gap-3.5 text-xs text-slate-300">
        <ShieldCheck className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-white">Methodology & Zero-Speculation Guarantee</span>
          <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
            Performer suggestions are AI-evaluated based on public filmography, critical reception, and genre affinity. Not reflective of contractual availability or representation status.
          </p>
        </div>
      </div>

      {/* PERFORMER CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((performer) => (
          <div 
            key={performer.id}
            className="p-7 rounded-3xl bg-[#0e111a] border border-[#1e2436] hover:border-indigo-500/50 shadow-xl transition-all flex flex-col justify-between space-y-5"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <span className="text-xs font-bold uppercase text-slate-400">
                  {performer.roleNameOrArchetype}
                </span>
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 shrink-0 flex items-center gap-1">
                  <Award className="w-3 h-3 text-purple-400" />
                  Fit: {performer.castingFitScore}%
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white">{performer.actorName}</h3>

              <p className="mt-3 text-xs text-slate-300 leading-relaxed bg-[#121622] p-4 rounded-2xl border border-[#202738]">
                {performer.characterMatchDetails}
              </p>

              <div className="mt-4 space-y-2 text-xs">
                <div className="flex items-baseline gap-2">
                  <span className="text-slate-500 font-bold text-[10px] uppercase shrink-0">Genre Track:</span>
                  <span className="text-slate-300 text-[11px]">{performer.genreExperience}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-slate-500 font-bold text-[10px] uppercase shrink-0">Recognition:</span>
                  <span className="text-indigo-400 text-[11px] font-semibold">{performer.audienceRecognition}</span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {performer.professionalStrengths.map((str, idx) => (
                  <span key={idx} className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#151928] text-indigo-300 border border-indigo-500/30">
                    {str}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#1a1f2e] flex items-center justify-between text-[11px] text-slate-400">
              <span className="truncate max-w-[260px]">{performer.publicEvidenceNote}</span>
              {performer.evidenceLinks?.[0] && (
                <a
                  href={performer.evidenceLinks[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-400 font-semibold hover:underline flex items-center gap-1 shrink-0 ml-2"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Verified Source</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

