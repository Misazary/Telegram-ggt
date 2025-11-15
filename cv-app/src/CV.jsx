import React from 'react';
import { Mail, Phone, MapPin, Globe, Zap, Brain, Code, ChevronRight, Award, Briefcase, GraduationCap, Languages, Heart } from 'lucide-react';

const CV = () => {
  return (
    <div className="bg-[#0A0E27] min-h-screen font-['Inter',sans-serif] text-[#E8EAED]">
      {/* PAGE 1 */}
      <div className="w-[210mm] h-[297mm] mx-auto bg-[#0A0E27] relative overflow-hidden page-break-after print:page-break-after-always">
        <div className="flex h-full">
          {/* SIDEBAR */}
          <div className="w-[33%] bg-gradient-to-b from-[#0E8C6A] to-[#0a5a47] p-8 text-white">
            {/* Photo */}
            <div className="flex justify-center mb-6">
              <div className="w-32 h-32 rounded-full border-4 border-[#FF6B6B] bg-[#151D3B] flex items-center justify-center overflow-hidden">
                <div className="text-6xl font-bold bg-gradient-to-r from-[#FF6B6B] to-[#F9AB00] bg-clip-text text-transparent">
                  RI
                </div>
              </div>
            </div>

            {/* Info Contact */}
            <div className="mb-8">
              <h3 className="text-lg font-bold mb-4 text-[#00FF88] flex items-center gap-2">
                <Mail size={18} /> Contact
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <Mail size={16} className="mt-1 flex-shrink-0" />
                  <span className="break-all">zarymisa131@gmail.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={16} className="flex-shrink-0" />
                  <span>+261 38 78 642 73</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="flex-shrink-0" />
                  <span>Antananarivo, Madagascar</span>
                </div>
              </div>
            </div>

            {/* Compétences */}
            <div className="mb-8">
              <h3 className="text-lg font-bold mb-4 text-[#00FF88] flex items-center gap-2">
                <Zap size={18} /> Expertise
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1 text-sm">
                    <span>n8n & Workflows</span>
                    <span className="text-[#00FF88]">95%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div className="bg-gradient-to-r from-[#00FF88] to-[#FF6B6B] h-2 rounded-full" style={{ width: '95%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1 text-sm">
                    <span>IA & LLM Integration</span>
                    <span className="text-[#00FF88]">90%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div className="bg-gradient-to-r from-[#00FF88] to-[#FF6B6B] h-2 rounded-full" style={{ width: '90%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1 text-sm">
                    <span>Python & Scripting</span>
                    <span className="text-[#00FF88]">85%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div className="bg-gradient-to-r from-[#00FF88] to-[#FF6B6B] h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1 text-sm">
                    <span>APIs & Platforms</span>
                    <span className="text-[#00FF88]">88%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div className="bg-gradient-to-r from-[#00FF88] to-[#FF6B6B] h-2 rounded-full" style={{ width: '88%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Langues */}
            <div className="mb-8">
              <h3 className="text-lg font-bold mb-4 text-[#00FF88] flex items-center gap-2">
                <Languages size={18} /> Langues
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Malagasy</span>
                  <span className="text-[#00FF88]">Natif</span>
                </div>
                <div className="flex justify-between">
                  <span>Français</span>
                  <span className="text-[#00FF88]">B2</span>
                </div>
                <div className="flex justify-between">
                  <span>Anglais</span>
                  <span className="text-[#00FF88]">B1</span>
                </div>
              </div>
            </div>

            {/* Centres d'intérêt */}
            <div>
              <h3 className="text-lg font-bold mb-4 text-[#00FF88] flex items-center gap-2">
                <Heart size={18} /> Centres d'intérêt
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>Automation & Workflows</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>IA & LLMs</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>Flight Simulation</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>Jeux d'échecs</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>Développement personnel</span>
                </div>
              </div>
            </div>
          </div>

          {/* CONTENU PRINCIPAL */}
          <div className="w-[67%] p-8 bg-[#0A0E27]">
            {/* En-tête */}
            <div className="mb-6">
              <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-[#0E8C6A] via-[#FF6B6B] to-[#F9AB00] bg-clip-text text-transparent">
                Ramanantsoà Iharimisa
              </h1>
              <h2 className="text-xl text-[#FF6B6B] font-semibold mb-2">
                Ingénieur Automation | n8n + LLM Integration
              </h2>
              <p className="text-sm text-[#A0AEC0]">20 ans • Antananarivo, Madagascar</p>
            </div>

            {/* Profil */}
            <div className="mb-6">
              <h3 className="text-xl font-bold mb-3 text-[#FF6B6B] flex items-center gap-2 border-b-2 border-[#FF6B6B]/30 pb-2">
                <Zap size={20} /> Profil Professionnel
              </h3>
              <p className="text-sm leading-relaxed text-[#E8EAED]">
                Ingénieur Automation spécialisé dans l'orchestration de workflows complexes avec n8n et l'intégration d'IA générative.
                Expert en conception de solutions d'automatisation métier combinant APIs (Google, Telegram, OpenAI) et traitement intelligent
                de données. Compétences avancées en prompt engineering et classification IA. Passionné par l'optimisation de processus et
                la création de systèmes d'automation à fort impact business. Recherche des opportunités pour concevoir des solutions
                d'automation innovantes dans un environnement tech moderne.
              </p>
            </div>

            {/* Projets Majeurs */}
            <div className="mb-6">
              <h3 className="text-xl font-bold mb-4 text-[#FF6B6B] flex items-center gap-2 border-b-2 border-[#FF6B6B]/30 pb-2">
                <Brain size={20} /> Projets Majeurs
              </h3>

              {/* Projet 1 */}
              <div className="mb-5 p-4 bg-gradient-to-br from-[#0E8C6A]/10 to-[#FF6B6B]/5 rounded-lg border-l-4 border-[#0E8C6A]">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-lg font-bold text-[#00FF88]">Calendrier Intelligent</h4>
                  <span className="text-xs text-[#A0AEC0]">Sept-Nov 2025</span>
                </div>
                <p className="text-xs text-[#FF6B6B] font-semibold mb-2">GAMO SA • Freelance</p>
                <p className="text-sm mb-3 leading-relaxed">
                  Système d'automatisation complet intégrant Google Calendar, notifications intelligentes via Telegram Bot,
                  et rappels vocaux IA utilisant OpenAI Text-to-Speech. Orchestration complexe via n8n permettant une
                  synchronisation automatique et des notifications multi-canal en temps réel.
                </p>
                <div className="mb-3">
                  <p className="text-xs font-semibold text-[#00FF88] mb-1">Impact:</p>
                  <ul className="text-xs space-y-1 text-[#E8EAED]">
                    <li className="flex items-start gap-2">
                      <ChevronRight size={12} className="mt-1 text-[#FF6B6B]" />
                      <span>Notifications intelligentes multi-canal (Calendar + Telegram)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={12} className="mt-1 text-[#FF6B6B]" />
                      <span>Rappels vocaux IA en temps réel via Text-to-Speech</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={12} className="mt-1 text-[#FF6B6B]" />
                      <span>Automatisation 100% sans intervention manuelle</span>
                    </li>
                  </ul>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 bg-[#FF6B6B]/20 border border-[#FF6B6B] rounded text-xs">n8n</span>
                  <span className="px-2 py-0.5 bg-[#FF6B6B]/20 border border-[#FF6B6B] rounded text-xs">Google Calendar</span>
                  <span className="px-2 py-0.5 bg-[#FF6B6B]/20 border border-[#FF6B6B] rounded text-xs">Telegram Bot</span>
                  <span className="px-2 py-0.5 bg-[#FF6B6B]/20 border border-[#FF6B6B] rounded text-xs">OpenAI TTS</span>
                  <span className="px-2 py-0.5 bg-[#FF6B6B]/20 border border-[#FF6B6B] rounded text-xs">Python</span>
                </div>
              </div>

              {/* Projet 2 */}
              <div className="p-4 bg-gradient-to-br from-[#0E8C6A]/10 to-[#FF6B6B]/5 rounded-lg border-l-4 border-[#FF6B6B]">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-lg font-bold text-[#00FF88]">Contrôle de Stock Intelligent</h4>
                  <span className="text-xs text-[#A0AEC0]">Sept-Nov 2025</span>
                </div>
                <p className="text-xs text-[#FF6B6B] font-semibold mb-2">MADO SA • Freelance</p>
                <p className="text-sm mb-3 leading-relaxed">
                  Automatisation complète du contrôle de stock manuel via classification IA (OpenAI API), traitement de fichiers Excel,
                  et orchestration n8n. Pipeline complet: ingestion → classification intelligente → formatage → output structuré
                  en 2-3 minutes au lieu de 20 heures manuelles.
                </p>
                <div className="mb-3 p-3 bg-[#0A0E27]/50 rounded border border-[#00FF88]/30">
                  <p className="text-xs font-semibold text-[#00FF88] mb-2">Résultats & Métriques:</p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#A0AEC0]">Avant:</span>
                      <span className="font-bold text-[#FF6B6B]">20h/semaine</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A0AEC0]">Après:</span>
                      <span className="font-bold text-[#00FF88]">30min/jour</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A0AEC0]">Réduction:</span>
                      <span className="font-bold text-[#00FF88]">98.8%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A0AEC0]">Gain/semaine:</span>
                      <span className="font-bold text-[#00FF88]">19h30</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 bg-[#FF6B6B]/20 border border-[#FF6B6B] rounded text-xs">n8n</span>
                  <span className="px-2 py-0.5 bg-[#FF6B6B]/20 border border-[#FF6B6B] rounded text-xs">OpenAI API</span>
                  <span className="px-2 py-0.5 bg-[#FF6B6B]/20 border border-[#FF6B6B] rounded text-xs">Python</span>
                  <span className="px-2 py-0.5 bg-[#FF6B6B]/20 border border-[#FF6B6B] rounded text-xs">Excel Processing</span>
                  <span className="px-2 py-0.5 bg-[#FF6B6B]/20 border border-[#FF6B6B] rounded text-xs">Classification IA</span>
                </div>
              </div>
            </div>

            {/* Formations */}
            <div>
              <h3 className="text-xl font-bold mb-4 text-[#FF6B6B] flex items-center gap-2 border-b-2 border-[#FF6B6B]/30 pb-2">
                <GraduationCap size={20} /> Formations
              </h3>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="text-xs text-[#A0AEC0] w-24 flex-shrink-0">2024 - 2025</div>
                  <div className="flex-1">
                    <h4 className="font-bold text-[#00FF88] text-sm">DTS Informatique</h4>
                    <p className="text-xs text-[#A0AEC0]">IS - IESI à Ambatomainty, Antananarivo</p>
                    <p className="text-xs text-[#FF6B6B] font-semibold">Mention Bien • En cours</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="text-xs text-[#A0AEC0] w-24 flex-shrink-0">2023 - 2024</div>
                  <div className="flex-1">
                    <h4 className="font-bold text-[#E8EAED] text-sm">L1 Informatique</h4>
                    <p className="text-xs text-[#A0AEC0]">RLG à Manjakaray, Madagascar</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="text-xs text-[#A0AEC0] w-24 flex-shrink-0">2021 - 2023</div>
                  <div className="flex-1">
                    <h4 className="font-bold text-[#E8EAED] text-sm">Baccalauréat Technique FTG</h4>
                    <p className="text-xs text-[#A0AEC0]">LTP Ampasampito, Antananarivo</p>
                    <p className="text-xs text-[#00FF88]">Formation technique approfondie en électronique & électrotechnique</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PAGE 2 */}
      <div className="w-[210mm] h-[297mm] mx-auto bg-[#0A0E27] relative overflow-hidden">
        <div className="flex h-full">
          {/* SIDEBAR PAGE 2 */}
          <div className="w-[33%] bg-gradient-to-b from-[#FF6B6B] to-[#F9AB00] p-8 text-white">
            <h3 className="text-2xl font-bold mb-6 text-white border-b-2 border-white/30 pb-2">
              Expertise Technique
            </h3>

            {/* Automation & Orchestration */}
            <div className="mb-6">
              <h4 className="text-lg font-bold mb-3 text-[#0A0E27] flex items-center gap-2">
                <Zap size={18} /> Automation & Orchestration
              </h4>
              <div className="space-y-1.5 text-sm">
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>n8n Workflows (design complexe)</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>API Integration</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>Automation Architecture</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>Workflow Design</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>Error Handling & Retry Logic</span>
                </div>
              </div>
            </div>

            {/* IA & LLM */}
            <div className="mb-6">
              <h4 className="text-lg font-bold mb-3 text-[#0A0E27] flex items-center gap-2">
                <Brain size={18} /> IA & LLM Integration
              </h4>
              <div className="space-y-1.5 text-sm">
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>OpenAI API (GPT models)</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>Gemini API</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>Prompt Engineering</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>Classification IA</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>Text-to-Speech (OpenAI TTS)</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>LLM Integration dans workflows</span>
                </div>
              </div>
            </div>

            {/* Développement */}
            <div className="mb-6">
              <h4 className="text-lg font-bold mb-3 text-[#0A0E27] flex items-center gap-2">
                <Code size={18} /> Développement
              </h4>
              <div className="space-y-1.5 text-sm">
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>Python (scripting, automation)</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>Data Processing & ETL</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>API Consumption</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>HTML/CSS/JS (basics)</span>
                </div>
              </div>
            </div>

            {/* Platforms & APIs */}
            <div className="mb-6">
              <h4 className="text-lg font-bold mb-3 text-[#0A0E27] flex items-center gap-2">
                <Globe size={18} /> Platforms & Services
              </h4>
              <div className="space-y-1.5 text-sm">
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>Google APIs (Calendar, Drive)</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>Telegram Bot API</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>OpenAI API</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>n8n Cloud & Self-hosted</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>Webhook Management</span>
                </div>
              </div>
            </div>

            {/* Soft Skills */}
            <div>
              <h4 className="text-lg font-bold mb-3 text-[#0A0E27] flex items-center gap-2">
                <Award size={18} /> Soft Skills
              </h4>
              <div className="space-y-1.5 text-sm">
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>Workflow Design</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>Problem Solving & Debugging</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>Adaptabilité</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>Apprentissage rapide</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  <span>Optimisation continue</span>
                </div>
              </div>
            </div>
          </div>

          {/* CONTENU PRINCIPAL PAGE 2 */}
          <div className="w-[67%] p-8 bg-[#0A0E27]">
            {/* Parcours Professionnel */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4 text-[#FF6B6B] flex items-center gap-2 border-b-2 border-[#FF6B6B]/30 pb-2">
                <Briefcase size={22} /> Parcours Professionnel
              </h3>

              {/* Expérience 1 */}
              <div className="mb-6 pl-4 border-l-4 border-[#0E8C6A]">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-lg font-bold text-[#00FF88]">Ingénieur Automation</h4>
                  <span className="text-sm text-[#A0AEC0]">Sept - Nov 2025</span>
                </div>
                <p className="text-sm text-[#FF6B6B] font-semibold mb-3">GAMO SA & MADO SA • Freelance</p>

                <div className="mb-3">
                  <p className="text-xs font-semibold text-[#00FF88] mb-2">Responsabilités principales:</p>
                  <ul className="space-y-1.5 text-sm">
                    <li className="flex items-start gap-2">
                      <ChevronRight size={14} className="mt-1 text-[#FF6B6B] flex-shrink-0" />
                      <span>Développement de 2 solutions d'automation critiques pour clients entreprise</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={14} className="mt-1 text-[#FF6B6B] flex-shrink-0" />
                      <span>Intégration complexe d'APIs (Google Calendar, Telegram Bot, OpenAI)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={14} className="mt-1 text-[#FF6B6B] flex-shrink-0" />
                      <span>Architecture de workflows n8n avancés avec orchestration multi-services</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={14} className="mt-1 text-[#FF6B6B] flex-shrink-0" />
                      <span>Classification et traitement intelligent de données avec IA (OpenAI API)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={14} className="mt-1 text-[#FF6B6B] flex-shrink-0" />
                      <span>Déploiement et validation en production de systèmes d'automation</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#00FF88] mb-2">Réalisations clés:</p>
                  <ul className="space-y-1.5 text-sm">
                    <li className="flex items-start gap-2">
                      <ChevronRight size={14} className="mt-1 text-[#00FF88] flex-shrink-0" />
                      <span>Calendrier Intelligent: n8n + Google Calendar + Telegram + OpenAI TTS</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={14} className="mt-1 text-[#00FF88] flex-shrink-0" />
                      <span>Contrôle de Stock Intelligent: réduction 98.8% du temps manuel (20h → 30min)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={14} className="mt-1 text-[#00FF88] flex-shrink-0" />
                      <span>Économies mesurables: 19h30/semaine sauvegardées pour le client</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Expérience 2 */}
              <div className="mb-6 pl-4 border-l-4 border-[#A0AEC0]/30">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-base font-bold text-[#E8EAED]">Support IT & Tutoring</h4>
                  <span className="text-sm text-[#A0AEC0]">2024 - 2025</span>
                </div>
                <p className="text-sm text-[#A0AEC0] mb-2">Freelance • Indépendant</p>
                <ul className="space-y-1 text-sm">
                  <li className="flex items-start gap-2">
                    <ChevronRight size={14} className="mt-1 text-[#A0AEC0] flex-shrink-0" />
                    <span>Support technique à distance et assistance sur outils informatiques</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight size={14} className="mt-1 text-[#A0AEC0] flex-shrink-0" />
                    <span>Diagnostic et résolution de problèmes techniques</span>
                  </li>
                </ul>
              </div>

              {/* Expérience 3 */}
              <div className="pl-4 border-l-4 border-[#A0AEC0]/30">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-base font-bold text-[#E8EAED]">Support Technique Windows</h4>
                  <span className="text-sm text-[#A0AEC0]">2021 - 2024</span>
                </div>
                <p className="text-sm text-[#A0AEC0] mb-2">Freelance • Indépendant</p>
                <ul className="space-y-1 text-sm">
                  <li className="flex items-start gap-2">
                    <ChevronRight size={14} className="mt-1 text-[#A0AEC0] flex-shrink-0" />
                    <span>Réinstallation et configuration de systèmes Windows</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight size={14} className="mt-1 text-[#A0AEC0] flex-shrink-0" />
                    <span>Maintenance système et résolution de problèmes techniques</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Résultats & Impact */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4 text-[#FF6B6B] flex items-center gap-2 border-b-2 border-[#FF6B6B]/30 pb-2">
                <Award size={22} /> Résultats & Impact
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gradient-to-br from-[#0E8C6A]/20 to-[#0E8C6A]/5 rounded-lg border-2 border-[#0E8C6A]/30">
                  <div className="text-3xl font-bold text-[#00FF88] mb-1">98.8%</div>
                  <p className="text-sm text-[#E8EAED]">Réduction du temps manuel</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-[#FF6B6B]/20 to-[#FF6B6B]/5 rounded-lg border-2 border-[#FF6B6B]/30">
                  <div className="text-3xl font-bold text-[#FF6B6B] mb-1">19.5h</div>
                  <p className="text-sm text-[#E8EAED]">Gain hebdomadaire</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-[#F9AB00]/20 to-[#F9AB00]/5 rounded-lg border-2 border-[#F9AB00]/30">
                  <div className="text-3xl font-bold text-[#F9AB00] mb-1">2</div>
                  <p className="text-sm text-[#E8EAED]">Solutions critiques déployées</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-[#1F6DB8]/20 to-[#1F6DB8]/5 rounded-lg border-2 border-[#1F6DB8]/30">
                  <div className="text-2xl font-bold text-[#1F6DB8] mb-1">n8n</div>
                  <p className="text-sm text-[#E8EAED]">Expert en automation</p>
                </div>
              </div>
            </div>

            {/* Stack Technologique */}
            <div>
              <h3 className="text-2xl font-bold mb-4 text-[#FF6B6B] flex items-center gap-2 border-b-2 border-[#FF6B6B]/30 pb-2">
                <Code size={22} /> Stack Technologique
              </h3>

              <div className="space-y-3">
                <div>
                  <p className="text-xs font-semibold text-[#00FF88] mb-2">Automation & Orchestration</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-[#0E8C6A]/20 border border-[#0E8C6A] rounded-full text-sm">n8n</span>
                    <span className="px-3 py-1 bg-[#0E8C6A]/20 border border-[#0E8C6A] rounded-full text-sm">Workflows</span>
                    <span className="px-3 py-1 bg-[#0E8C6A]/20 border border-[#0E8C6A] rounded-full text-sm">Webhooks</span>
                    <span className="px-3 py-1 bg-[#0E8C6A]/20 border border-[#0E8C6A] rounded-full text-sm">API Integration</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#00FF88] mb-2">IA & LLM</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-[#FF6B6B]/20 border border-[#FF6B6B] rounded-full text-sm">OpenAI API</span>
                    <span className="px-3 py-1 bg-[#FF6B6B]/20 border border-[#FF6B6B] rounded-full text-sm">Gemini API</span>
                    <span className="px-3 py-1 bg-[#FF6B6B]/20 border border-[#FF6B6B] rounded-full text-sm">Prompt Engineering</span>
                    <span className="px-3 py-1 bg-[#FF6B6B]/20 border border-[#FF6B6B] rounded-full text-sm">Text-to-Speech</span>
                    <span className="px-3 py-1 bg-[#FF6B6B]/20 border border-[#FF6B6B] rounded-full text-sm">Classification IA</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#00FF88] mb-2">Développement</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-[#F9AB00]/20 border border-[#F9AB00] rounded-full text-sm">Python</span>
                    <span className="px-3 py-1 bg-[#F9AB00]/20 border border-[#F9AB00] rounded-full text-sm">Scripting</span>
                    <span className="px-3 py-1 bg-[#F9AB00]/20 border border-[#F9AB00] rounded-full text-sm">Data Processing</span>
                    <span className="px-3 py-1 bg-[#F9AB00]/20 border border-[#F9AB00] rounded-full text-sm">Excel Processing</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#00FF88] mb-2">Platforms & Services</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-[#1F6DB8]/20 border border-[#1F6DB8] rounded-full text-sm">Google Calendar API</span>
                    <span className="px-3 py-1 bg-[#1F6DB8]/20 border border-[#1F6DB8] rounded-full text-sm">Telegram Bot API</span>
                    <span className="px-3 py-1 bg-[#1F6DB8]/20 border border-[#1F6DB8] rounded-full text-sm">Google Workspace</span>
                    <span className="px-3 py-1 bg-[#1F6DB8]/20 border border-[#1F6DB8] rounded-full text-sm">n8n Cloud</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* STYLES D'IMPRESSION */}
      <style>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 0;
          }

          body {
            margin: 0;
            padding: 0;
          }

          .page-break-after {
            page-break-after: always;
          }

          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            color-adjust: exact !important;
          }
        }
      `}</style>
    </div>
  );
};

export default CV;
