'use client';

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Award, Truck, ShieldCheck, Users, Star, MapPin, Phone, Clock,
  ChevronRight, Paintbrush, Wrench, Droplets, Zap, ArrowRight,
  CheckCircle2, Heart, Target, TrendingUp
} from 'lucide-react';

import { useSettings } from '../context/SettingsContext';

// Animated counter hook
function useCountUp(end: number, duration: number = 2000, startOnView: boolean = true) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!startOnView) {
      setHasStarted(true);
    }
  }, [startOnView]);

  useEffect(() => {
    if (!startOnView) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasStarted, startOnView]);

  useEffect(() => {
    if (!hasStarted) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [hasStarted, end, duration]);

  return { count, ref };
}

export default function AboutUsPage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stat1 = useCountUp(10000, 2500);
  const stat2 = useCountUp(250, 2000);
  const stat3 = useCountUp(98, 2000);
  const stat4 = useCountUp(24, 2000);

  const values = [
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Qualité Premium',
      description: 'Nous sélectionnons les meilleurs vélos et E-Bikes certifiés pour une expérience de conduite inégalée et une durabilité éprouvée.',
      gradient: 'from-amber-500 to-amber-600',
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: 'Sécurité Garantie',
      description: 'Freins à disque, éclairage LED haute visibilité et pneus anti-crevaison sur tous nos modèles premium pour rouler en toute sécurité.',
      gradient: 'from-amber-600 to-primary',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'SAV & Réparations',
      description: 'Notre atelier certifié assure l&apos;entretien, les réglages et les réparations pour prolonger la vie de votre vélo.',
      gradient: 'from-primary to-accent',
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: 'Livraison Nationwide',
      description: 'Livraison express de votre vélo assemblé et réglé partout au Maroc, avec kit de démarrage offert.',
      gradient: 'from-amber-700 to-amber-800',
    },
  ];

  const timeline = [
    { year: '2019', title: 'La Vision', desc: 'Lancement de Pickalty avec une vision claire : offrir des vélos et E-Bikes premium accessibles à tous les Marocains.' },
    { year: '2021', title: 'Innovation', desc: 'Introduction de notre première gamme d’E-Bikes haute performance avec longue autonomie pour les navetteurs urbains.' },
    { year: '2023', title: 'Expansion', desc: 'Ouverture de notre showroom à Casablanca et lancement du réseau de techniciens partenaires dans 10 villes.' },
    { year: '2026', title: 'Le Futur', desc: 'Leader national avec 250+ modèles, service premium et engagement pour une mobilité durable et zéro carbone.' },
  ];

  const categories = [
    { icon: <Zap className="w-6 h-6" />, name: 'E-Bikes', count: '80+' },
    { icon: <Wrench className="w-6 h-6" />, name: 'Accessoires', count: '200+' },
    { icon: <ShieldCheck className="w-6 h-6" />, name: 'Sécurité', count: '60+' },
    { icon: <Clock className="w-6 h-6" />, name: 'Pièces', count: '400+' },
  ];

  const { settings } = useSettings();

  const rawAddress = settings?.address || "Rue de la Technologie, Casablanca, Maroc";
  const addressParts = rawAddress.split(',');
  const addr1 = addressParts[0].trim();
  const addr2 = addressParts.slice(1).join(',').trim();

  return (
        <div className="flex-1 flex flex-col bg-[#F8F8F8]">

      {/* ═══════════ HERO SECTION ═══════════ */}
      <section className="relative h-[620px] overflow-hidden">
        {/* Parallax background */}
        <div
          className="absolute inset-0 scale-110"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        >
          <Image
            src="/about.png"
            alt="Pickalty Premium Bikes showroom"
            fill
            className="object-cover"
            priority
          />
        </div>
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-[#F8F8F8] z-10" />

        {/* Content */}
        <div className="relative z-20 h-full flex flex-col items-center justify-center px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 backdrop-blur-md border border-primary/20 text-primary text-sm font-black mb-8 animate-fade-in uppercase tracking-widest">
            <Star className="w-4 h-4 fill-current" />
            VOTRE PARTENAIRE CYCLISTE DEPUIS 2019
          </div>
          <h1 className="text-white text-5xl md:text-7xl font-black mb-6 tracking-tight leading-[1.1] max-w-4xl italic uppercase">
            À Propos de
            <span className="block text-primary">
              Pickalty
            </span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl font-medium leading-relaxed max-w-2xl mb-10 italic">
            Plus qu&apos;un vélo — une révolution pour vos trajets quotidiens
            alliant design premium, performance et éco-responsabilité.
          </p>
          <div className="flex gap-4">
            <Link
              href="/produits"
              className="group flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-xl font-black text-[13px] uppercase tracking-wider hover:bg-accent transition-all shadow-lg shadow-primary/20 hover:-translate-y-1"
            >
              Voir la collection
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl font-black text-[13px] uppercase tracking-wider hover:bg-white/20 transition-all"
            >
              Nous contacter
            </Link>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0 z-20">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 80L60 73.3C120 66.7 240 53.3 360 46.7C480 40 600 40 720 46.7C840 53.3 960 66.7 1080 70C1200 73.3 1320 66.7 1380 63.3L1440 60V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z" fill="#F8F8F8" />
          </svg>
        </div>
      </section>

      {/* ═══════════ STATS BANNER ═══════════ */}
      <section className="relative -mt-2 z-30">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { ref: stat1.ref, count: stat1.count.toLocaleString(), suffix: '+', label: 'Riders Satisfaits', icon: <Users className="w-5 h-5" /> },
              { ref: stat2.ref, count: stat2.count, suffix: '+', label: 'Modèles Disponibles', icon: <Zap className="w-5 h-5" /> },
              { ref: stat3.ref, count: stat3.count, suffix: '%', label: 'Satisfaction Client', icon: <TrendingUp className="w-5 h-5" /> },
              { ref: stat4.ref, count: stat4.count, suffix: '/7', label: 'Support Client', icon: <Clock className="w-5 h-5" /> },
            ].map((stat, i) => (
              <div
                key={i}
                ref={stat.ref}
                className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 text-center hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary mb-3 group-hover:bg-primary group-hover:text-white transition-colors">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-black text-[#111111] mb-1">
                  {stat.count}{stat.suffix}
                </div>
                <div className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ OUR STORY ═══════════ */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest mb-6 border border-primary/20">
                <CheckCircle2 className="w-4 h-4" />
                Notre Vision
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-[#111111] mb-6 leading-tight italic uppercase">
                Redéfinir le trajet <span className="text-primary">durable</span>
              </h2>
              <div className="space-y-5 text-slate-600 text-[16px] leading-relaxed italic font-medium">
                <p>
                  Née d&apos;une passion pour le cyclisme et la mobility verte, Pickalty s&apos;est donnée
                  pour mission d&apos;offrir les meilleurs vélos et E-Bikes du marché marocain
                  avec un service de qualité exceptionnelle.
                </p>
                <p>
                  Ce qui a commencé comme une passion pour l&apos;ingénierie vélo est devenu aujourd&apos;hui
                  la référence nationale pour les cyclistes urbains, les amateurs de VTT
                  et les adeptes de la mobilité électrique intelligente.
                </p>
                <p>
                  Notre philosophie : <strong>Performance, Confort et Style</strong>.
                  Chaque vélo est testé et validé par nos experts avant d&apos;être proposé.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {categories.map((cat, i) => (
                  <div key={i} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-black uppercase tracking-widest hover:border-primary/30 hover:bg-primary/5 transition-colors cursor-default">
                    <span className="text-primary">{cat.icon}</span>
                    {cat.name}
                    <span className="text-slate-500 text-[10px]">({cat.count})</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-[48px] overflow-hidden shadow-lg border border-slate-200 bg-white">
                <Image
                  src="/about.png"
                  alt="Pickalty bikes — notre sélection premium"
                  width={600}
                  height={500}
                  className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-lg border border-slate-200 max-w-[220px]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-black text-[#111111] uppercase tracking-widest">Moteur 250W</div>
                    <div className="text-[10px] text-slate-550 uppercase font-bold">E-Bike Premium</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ VALUES ═══════════ */}
      <section className="py-24 bg-[#F8F8F8]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest mb-4 border border-primary/20">
              <Heart className="w-4 h-4" />
              L&apos;ADN PICKALTY
            </div>
            <h2 className="text-4xl font-black text-[#111111] mb-4 italic uppercase">
              Nos Piliers de <span className="text-primary">Performance</span>
            </h2>
            <p className="text-slate-550 max-w-xl mx-auto text-lg italic font-medium">
              Nous ne vendons pas juste des vélos, nous construisons le futur de la mobilité durable.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <div
                key={i}
                className="group bg-white rounded-[32px] p-8 shadow-md border border-slate-200 hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 cursor-default"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${value.gradient} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                  {value.icon}
                </div>
                <h3 className="text-xl font-black text-[#111111] mb-3 italic uppercase">{value.title}</h3>
                <p className="text-slate-500 text-[15px] leading-relaxed italic font-medium">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ TIMELINE ═══════════ */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest mb-4 border border-primary/20">
              <Clock className="w-4 h-4" />
              L'Évolution
            </div>
            <h2 className="text-4xl font-black text-[#111111] mb-4 italic uppercase">
              Notre Accélération <span className="text-primary">Pickalty</span>
            </h2>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-primary/30 to-slate-200 hidden md:block" />

            <div className="space-y-12 md:space-y-0">
              {timeline.map((item, i) => (
                <div key={i} className={`relative flex items-center md:mb-16 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Content side */}
                  <div className={`w-full md:w-[calc(50%-40px)] ${i % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                    <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 hover:border-primary/30 transition-all duration-300">
                      <span className="inline-block text-primary text-xs font-black mb-2 bg-primary/10 px-3 py-1 rounded-full uppercase tracking-tighter">{item.year}</span>
                      <h3 className="text-xl font-black text-[#111111] mb-2 italic uppercase">{item.title}</h3>
                      <p className="text-slate-500 text-[15px] font-medium italic">{item.desc}</p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-primary border-4 border-white shadow-md flex items-center justify-center hidden md:flex z-10">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>

                  {/* Empty side */}
                  <div className="hidden md:block w-[calc(50%-40px)]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ DELIVERY / SERVICES ═══════════ */}
      <section className="py-24 bg-[#F8F8F8] relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-slate-200 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative rounded-[48px] overflow-hidden shadow-lg border border-slate-200">
              <Image
                src="/about2.png"
                alt="Support client et service MOL"
                width={600}
                height={450}
                className="w-full h-[450px] object-cover"
              />
              {/* Floating badge */}
              <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md rounded-xl px-4 py-3 border border-slate-200/50 shadow-md">
                <div className="text-[#111111] font-black text-lg uppercase italic">Livraison Express</div>
                <div className="text-primary text-[10px] font-black uppercase tracking-widest">Partout au Maroc</div>
              </div>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest mb-6 border border-primary/20">
                <Truck className="w-4 h-4" />
                Support Pickalty
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-[#111111] mb-6 leading-tight italic uppercase">
                Un service <span className="text-primary">Premium</span>
              </h2>
              <p className="text-slate-650 text-lg mb-8 leading-relaxed italic font-medium">
                De l&apos;achat à la maintenance, nous sommes à vos côtés pour garantir
                que votre vélo reste toujours prêt à l&apos;action.
              </p>
              <div className="space-y-4">
                {[
                  'Expédition sécurisée sous 48h max',
                  'Atelier de maintenance certifié Pickalty',
                  'Support technique via WhatsApp 7j/7',
                  'Garantie premium 2 ans pièces & MO',
                  'Essai gratuit en boutique à Casablanca',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-700">
                    <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-[15px] font-medium italic">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/contact"
                className="mt-10 inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-xl font-black text-[13px] uppercase tracking-wider hover:bg-[#229b46] transition-all shadow-lg shadow-primary/20 hover:-translate-y-1 group"
              >
                Nous contacter
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ LOCATION / CONTACT ═══════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest mb-4 border border-primary/20">
              <MapPin className="w-4 h-4" />
              Showroom
            </div>
            <h2 className="text-4xl font-black text-[#111111] mb-4 italic uppercase">
              Rendez-nous <span className="text-primary">visite</span>
            </h2>
            <p className="text-slate-550 max-w-xl mx-auto text-lg italic font-medium">
              Venez tester nos modèles dans notre showroom de Casablanca.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-[32px] p-8 shadow-md border border-slate-200 hover:border-primary/30 transition-all text-center group">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                <MapPin className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-[#111111] mb-2 italic uppercase">Adresse</h3>
              <p className="text-slate-500 font-medium italic">{addr1} <br />{addr2}</p>
            </div>
            <div className="bg-white rounded-[32px] p-8 shadow-md border border-slate-200 hover:border-primary/30 transition-all text-center group">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                <Phone className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-[#111111] mb-2 italic uppercase">WhatsApp</h3>
              <p className="text-slate-500 font-medium italic">{settings?.phoneNumber || "+212 6 00 00 00 00"}</p>
            </div>
            <div className="bg-white rounded-[32px] p-8 shadow-md border border-slate-200 hover:border-primary/30 transition-all text-center group">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                <Clock className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-[#111111] mb-2 italic uppercase">Horaires</h3>
              <div className="text-slate-500 font-medium italic">
                {settings?.workingHours ? (
                  settings.workingHours.split('\n').map((line, idx) => (
                    <p key={idx} className="mb-1">{line.trim()}</p>
                  ))
                ) : (
                  <>
                    <p className="mb-1">Lun – Sam : 9h00 – 20h00</p>
                    <p>Dimanche : Fermé</p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section className="py-20 bg-primary relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-black/5" />
        <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-black/5" />

        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-slate-950 text-4xl md:text-5xl font-black mb-6 leading-tight italic uppercase">
            Libérez votre trajectoire dès aujourd'hui
          </h2>
          <p className="text-slate-900/80 text-lg mb-10 max-w-2xl mx-auto font-black uppercase tracking-tighter">
            Explorez notre sélection premium de vélos et E-Bikes et bénéficiez de l&apos;expertise Pickalty
            pour choisir votre compagnon de route idéal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/produits"
              className="group inline-flex items-center justify-center gap-2 bg-black text-white px-10 py-4 rounded-xl font-black text-[14px] uppercase tracking-wider hover:bg-slate-900 transition-all shadow-xl hover:-translate-y-1"
            >
              Explorer le store
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-slate-900/40 text-slate-900 px-10 py-4 rounded-xl font-black text-[14px] uppercase tracking-wider hover:bg-slate-900/5 transition-all"
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
