import React, { lazy, Suspense } from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import ButtonLink from "../ui/ButtonLink";
import Icon from "../ui/Icon";

// three.js is split into its own chunk so the hero text paints immediately.
const GalaxyBackground = lazy(() => import("../three/GalaxyBackground"));

const Home = () => {
  const { data, fill } = usePortfolio();
  const { hero, profile } = data;
  return (
    <section
      id="home"
      className="section-bg relative isolate flex min-h-[100svh] w-full items-center overflow-hidden"
    >
      <Suspense fallback={null}>
        <GalaxyBackground />
      </Suspense>

      <div className="hero-in mx-auto w-full max-w-content px-5 pb-16 pt-24 sm:px-8">
        <p className="text-base text-brand-400 sm:text-lg" style={{ "--i": 0 }}>
          {hero.greeting}
        </p>
        <h1 className="mt-2 text-4xl font-bold text-white sm:text-6xl lg:text-7xl" style={{ "--i": 1 }}>
          {profile.name}
        </h1>
        <p
          className="mt-2 text-2xl font-semibold text-slate-400 sm:text-5xl lg:text-6xl"
          style={{ "--i": 2 }}
        >
          {hero.headline}
        </p>
        <p
          className="max-w-[720px] py-6 text-base leading-relaxed text-slate-300 sm:text-lg"
          style={{ "--i": 3 }}
        >
          {fill(hero.intro)}
        </p>
        <div className="flex flex-wrap gap-4" style={{ "--i": 4 }}>
          <ButtonLink href={hero.primaryCta.href} className="group">
            {hero.primaryCta.label}
            <Icon
              name="arrowRight"
              size={20}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </ButtonLink>
          <ButtonLink href={hero.secondaryCta.href} variant="outline">
            {hero.secondaryCta.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
};

export default Home;
