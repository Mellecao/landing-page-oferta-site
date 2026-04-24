"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronRight,
  Clock3,
  Globe,
  Layers3,
  LineChart,
  Lock,
  MessageCircleMore,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import BrandLockup from "@/components/brand-lockup";
import ParticleBackground from "@/components/particle-background";
import SiteLoader from "@/components/site-loader";
import { landingContent } from "@/lib/landing-content";
import { buildWhatsAppLink } from "@/lib/whatsapp";

gsap.registerPlugin(ScrollTrigger);

const trustIcons = [Globe, BadgeCheck, Lock, ShieldCheck];
const sectionIds = {
  offers: "ofertas",
  support: "suporte",
} as const;

export default function LandingPage() {
  const [fontsReady, setFontsReady] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [modelReady, setModelReady] = useState(false);
  const [minimumTimeReached, setMinimumTimeReached] = useState(false);
  const [loaderHidden, setLoaderHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);
  const heroPrimaryRef = useRef<HTMLAnchorElement>(null);
  const heroSecondaryRef = useRef<HTMLAnchorElement>(null);
  const finalCtaRef = useRef<HTMLAnchorElement>(null);

  const whatsappLink = buildWhatsAppLink(
    landingContent.contact.whatsappNumber,
    landingContent.contact.whatsappMessage,
  );

  const progressSteps = [fontsReady, sceneReady, modelReady, minimumTimeReached];
  const progress =
    (progressSteps.filter(Boolean).length / progressSteps.length) * 100;
  const isLoaderComplete = progressSteps.every(Boolean);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyMotionPreference = () => setReducedMotion(mediaQuery.matches);
    applyMotionPreference();
    mediaQuery.addEventListener("change", applyMotionPreference);

    document.fonts.ready.then(() => setFontsReady(true));
    const timeout = window.setTimeout(() => setMinimumTimeReached(true), 1000);

    return () => {
      mediaQuery.removeEventListener("change", applyMotionPreference);
      window.clearTimeout(timeout);
    };
  }, []);

  useLayoutEffect(() => {
    if (!loaderHidden || !mainRef.current) return;

    const context = gsap.context(() => {
      if (reducedMotion) {
        gsap.set("[data-reveal]", { clearProps: "all", opacity: 1 });
        return;
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 84%",
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
        gsap.to(element, {
          yPercent: -14,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      [heroPrimaryRef.current, finalCtaRef.current].forEach((button) => {
        if (!button) return;
        gsap.to(button, {
          boxShadow: "0 0 24px rgba(57,254,21,0.16), 0 0 46px rgba(57,254,21,0.06)",
          duration: 1.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, mainRef);

    return () => {
      context.revert();
    };
  }, [loaderHidden, reducedMotion]);

  return (
    <>
      {!loaderHidden ? (
        <SiteLoader
          progress={progress}
          complete={isLoaderComplete}
          onHidden={() => setLoaderHidden(true)}
          onModelReady={() => setModelReady(true)}
        />
      ) : null}

      <ParticleBackground
        reducedMotion={reducedMotion}
        onReady={() => setSceneReady(true)}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(circle_at_top,rgba(57,254,21,0.06),transparent_26%),radial-gradient(circle_at_70%_8%,rgba(255,255,255,0.05),transparent_18%)]"
      />

      <main ref={mainRef} className="relative z-10 overflow-hidden">
        <header className="sticky top-0 z-40 border-b border-white/6 bg-black/20 backdrop-blur-xl">
          <div className="shell flex items-center justify-between py-4">
            <BrandLockup compact />
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white transition hover:border-brand/40 hover:bg-white/[0.07] focus-visible:border-brand"
            >
              <MessageCircleMore className="size-4" />
              WhatsApp
            </a>
          </div>
        </header>

        <section className="relative min-h-[calc(100vh-73px)] border-b border-white/6">
          <div
            data-parallax
            aria-hidden="true"
            className="absolute inset-x-0 top-10 z-0 mx-auto h-[420px] max-w-7xl rounded-full bg-[radial-gradient(circle,rgba(57,254,21,0.12),transparent_58%)] blur-3xl"
          />
          <div className="shell relative z-10 grid min-h-[calc(100vh-73px)] items-center gap-12 py-12 lg:grid-cols-[1.08fr_0.92fr] lg:py-16">
            <div data-reveal className="max-w-3xl">
              <div className="section-kicker hidden md:inline-flex">
                <Sparkles className="size-4 text-brand" />
                BlackElephant Digital Studio
              </div>

              <div className="mt-6 hidden md:block">
                <BrandLockup />
              </div>

              <h1 className="mt-8 max-w-3xl text-[2.35rem] leading-[0.92] text-white sm:text-[3.2rem] lg:text-[4.2rem]">
                {landingContent.hero.headline}
              </h1>

              <p className="mt-5 max-w-xl font-mono text-sm leading-6 text-white/74 sm:text-base">
                {landingContent.hero.subheadline}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  ref={heroPrimaryRef}
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand px-6 py-3 text-sm font-medium text-brand-foreground transition hover:translate-y-[-1px] hover:bg-[#58ff39]"
                >
                  {landingContent.hero.primaryCta}
                  <ArrowRight className="size-5" />
                </a>
                <a
                  ref={heroSecondaryRef}
                  href={`#${sectionIds.offers}`}
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white transition hover:border-brand/35 hover:bg-white/[0.06]"
                >
                  {landingContent.hero.secondaryCta}
                  <ChevronRight className="size-5 text-brand" />
                </a>
              </div>
            </div>

            <div data-reveal className="relative">
              <div className="glass-panel glass-border rounded-[32px] p-5 sm:p-6">
                <div className="rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-6">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-white/46">
                      Oferta principal
                    </p>
                    <span className="rounded-full border border-brand/20 bg-brand-soft px-3 py-1 font-mono text-[11px] uppercase tracking-[0.24em] text-brand">
                      até 72h
                    </span>
                  </div>

                  <div className="mt-6 space-y-3">
                    {landingContent.offers.slice(0, 2).map((offer) => (
                      <article
                        key={offer.title}
                        className="rounded-[24px] border border-white/8 bg-white/[0.03] p-5 transition hover:border-brand/25"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-base font-medium text-white">
                              {offer.title}
                            </p>
                            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.22em] text-white/44">
                              {offer.subtitle}
                            </p>
                          </div>
                          <span className="text-lg font-medium text-brand">
                            {offer.price}
                          </span>
                        </div>

                        <p className="mt-3 text-xs leading-6 text-white/66">
                          {offer.description}
                        </p>
                      </article>
                    ))}
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {landingContent.hero.trustBadges.map((item, index) => {
                      const Icon = trustIcons[index];
                      return (
                        <div
                          key={item}
                          className="flex min-h-14 items-center gap-3 rounded-[22px] border border-white/8 bg-white/[0.025] px-4"
                        >
                          <div className="rounded-full border border-brand/15 bg-brand-soft p-2">
                            <Icon className="size-4 text-brand" />
                          </div>
                          <span className="text-xs font-medium text-white/76">
                            {item}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-white/6 py-5">
          <div className="shell">
            <div data-reveal className="glass-panel rounded-full px-5 py-4">
              <div className="flex flex-wrap items-center justify-center gap-4 text-center font-mono text-[11px] uppercase tracking-[0.28em] text-white/56 sm:gap-8">
                {landingContent.hero.trustBadges.map((badge) => (
                  <span key={badge} className="inline-flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-brand" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-18 sm:py-24">
          <div className="shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div data-reveal>
              <span className="section-kicker">Dor e percepção</span>
              <h2 className="section-title mt-6">
                Seu digital precisa transmitir o tamanho real da sua empresa.
              </h2>
              <p className="section-copy mt-5">
                O problema não é só design. É percepção, confiança e clareza comercial.
              </p>
            </div>

            <div className="grid gap-4">
              {landingContent.painPoints.map((point) => (
                <article
                  key={point}
                  data-reveal
                  className="glass-panel glass-border rounded-[28px] p-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-1 rounded-full border border-brand/15 bg-brand-soft p-2">
                      <LineChart className="size-4 text-brand" />
                    </div>
                    <p className="text-sm leading-7 text-white/72">{point}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-white/6 bg-white/[0.015] py-18 sm:py-24">
          <div className="shell">
            <div data-reveal className="max-w-3xl">
              <span className="section-kicker">Solução sob medida</span>
              <h2 className="section-title mt-6">
                Estrutura premium para vender melhor e publicar rápido.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {landingContent.solutions.map((solution, index) => (
                <article
                  key={solution.title}
                  data-reveal
                  className="glass-panel glass-border rounded-[30px] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/46">
                      0{index + 1}
                    </span>
                    <div className="rounded-full border border-brand/15 bg-brand-soft p-2">
                      <Layers3 className="size-4 text-brand" />
                    </div>
                  </div>
                  <h3 className="mt-6 text-xl font-medium text-white">
                    {solution.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/68">
                    {solution.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id={sectionIds.offers} className="py-18 sm:py-24">
          <div className="shell">
            <div data-reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <span className="section-kicker">Comprar</span>
                <h2 className="section-title mt-6">
                  Escolha a oferta certa e coloque sua marca no ar.
                </h2>
              </div>
              <p className="max-w-md font-mono text-xs leading-6 text-white/58">
                As versões com teste A/B são para quem quer otimizar com mais precisão.
              </p>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              {landingContent.offers.map((offer) => (
                <article
                  key={offer.title}
                  data-reveal
                  className="glass-panel glass-border rounded-[32px] p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-xl font-medium text-white">
                          {offer.title}
                        </h3>
                        {offer.highlight ? (
                          <span className="rounded-full border border-brand/20 bg-brand-soft px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-brand">
                            {offer.highlight}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.26em] text-white/44">
                        {offer.subtitle}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-medium text-brand">
                        {offer.price}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-white/68">
                    {offer.description}
                  </p>

                  <ul className="mt-6 grid gap-3">
                    {offer.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 rounded-[18px] border border-white/7 bg-white/[0.03] px-4 py-3 text-xs text-white/74"
                      >
                        <Check className="size-4 text-brand" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id={sectionIds.support}
          className="border-y border-white/6 bg-white/[0.015] py-18 sm:py-24"
        >
          <div className="shell">
            <div data-reveal className="max-w-3xl">
              <span className="section-kicker">Suporte mensal</span>
              <h2 className="section-title mt-6">
                Continue evoluindo sem perder padrão.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 xl:grid-cols-[1fr_1fr_0.8fr]">
              {landingContent.supportPlans.map((plan) => (
                <article
                  key={plan.title}
                  data-reveal
                  className="glass-panel glass-border rounded-[30px] p-6"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/44">
                    Plano recorrente
                  </p>
                  <h3 className="mt-4 text-xl font-medium text-white">
                    {plan.title}
                  </h3>
                  <p className="mt-4 text-2xl font-medium text-brand">
                    {plan.price}
                  </p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/42">
                    {plan.afterPrice}
                  </p>
                  <p className="mt-5 text-sm leading-7 text-white/68">
                    {plan.description}
                  </p>
                  <ul className="mt-5 grid gap-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-xs text-white/76"
                      >
                        <Check className="size-4 text-brand" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}

              <article
                data-reveal
                className="glass-panel glass-border rounded-[30px] p-6"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/44">
                  Estrutura complementar
                </p>
                <h3 className="mt-4 text-xl font-medium text-white">
                  {landingContent.addonEmail.title}
                </h3>
                <p className="mt-4 text-2xl font-medium text-brand">
                  {landingContent.addonEmail.price}
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/42">
                  {landingContent.addonEmail.afterPrice}
                </p>
                <p className="mt-5 text-sm leading-7 text-white/68">
                  {landingContent.addonEmail.description}
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="py-18 sm:py-24">
          <div className="shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div data-reveal>
              <span className="section-kicker">Como acontece</span>
              <h2 className="section-title mt-6">
                Processo rápido e direto ao ponto.
              </h2>
              <p className="section-copy mt-5">
                Tiramos o projeto do papel com rapidez e clareza.
              </p>
            </div>

            <div className="space-y-4">
              {landingContent.process.map((step, index) => (
                <article
                  key={step.title}
                  data-reveal
                  className="glass-panel glass-border rounded-[28px] p-5"
                >
                  <div className="flex items-start gap-5">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-brand/15 bg-brand-soft font-mono text-sm text-brand">
                      0{index + 1}
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-white">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-white/68">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-white/6 bg-white/[0.015] py-18 sm:py-24">
          <div className="shell">
            <div data-reveal className="max-w-3xl">
              <span className="section-kicker">Trajetória</span>
              <h2 className="section-title mt-6">
                Uma trajetória que saiu do software e chegou à expansão digital.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-4">
              {landingContent.companyTimeline.map((item) => (
                <article
                  key={item.year}
                  data-reveal
                  className="glass-panel glass-border rounded-[28px] p-5"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand">
                    {item.year}
                  </p>
                  <h3 className="mt-4 text-xl font-medium text-white">
                    {item.label}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/68">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-18 sm:py-24">
          <div className="shell">
            <div data-reveal className="max-w-3xl">
              <span className="section-kicker">Credibilidade pronta</span>
              <h2 className="section-title mt-6">
                Estrutura pronta para receber provas sociais reais.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {landingContent.proofPlaceholders.map((item) => (
                <article
                  key={item.title}
                  data-reveal
                  className="glass-panel glass-border rounded-[32px] p-6"
                >
                  <div className="inline-flex rounded-full border border-brand/15 bg-brand-soft p-2">
                    <Sparkles className="size-4 text-brand" />
                  </div>
                  <h3 className="mt-5 text-xl font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/68">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-white/6 bg-white/[0.015] py-18 sm:py-24">
          <div className="shell grid gap-5 lg:grid-cols-2">
            <div data-reveal className="max-w-2xl">
              <span className="section-kicker">FAQ</span>
              <h2 className="section-title mt-6">
                Respostas rápidas para destravar a decisão.
              </h2>
            </div>
            <div className="space-y-4">
              {landingContent.faq.map((item) => (
                <article
                  key={item.question}
                  data-reveal
                  className="glass-panel glass-border rounded-[26px] p-5"
                >
                  <h3 className="text-lg font-medium text-white">
                    {item.question}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/68">
                    {item.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-20 sm:py-28">
          <div
            data-parallax
            aria-hidden="true"
            className="absolute left-1/2 top-10 z-0 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(57,254,21,0.13),transparent_64%)] blur-3xl"
          />
          <div className="shell relative z-10">
            <div
              data-reveal
              className="glass-panel glass-border rounded-[40px] px-6 py-10 text-center sm:px-10 sm:py-12"
            >
              <div className="mx-auto inline-flex rounded-full border border-brand/15 bg-brand-soft p-3">
                <Clock3 className="size-5 text-brand" />
              </div>
              <h2 className="mx-auto mt-8 max-w-4xl text-3xl font-medium leading-[0.96] text-white sm:text-4xl lg:text-5xl">
                Sua empresa pode entrar no digital com mais autoridade.
              </h2>
              <p className="mx-auto mt-5 max-w-2xl font-mono text-sm leading-7 text-white/68 sm:text-base">
                A BlackElephant entrega estrutura, acabamento e velocidade para sua marca vender melhor.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  ref={finalCtaRef}
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand px-7 py-3 text-sm font-medium text-brand-foreground transition hover:translate-y-[-1px] hover:bg-[#58ff39]"
                >
                  {landingContent.contact.whatsappLabel}
                  <MessageCircleMore className="size-5" />
                </a>
                <div className="inline-flex min-h-12 items-center rounded-full border border-white/10 bg-white/[0.03] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-white/56">
                  {landingContent.contact.whatsappNumber}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
