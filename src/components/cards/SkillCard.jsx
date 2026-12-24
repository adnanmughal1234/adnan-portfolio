import React from "react";
import Reveal from "../ui/Reveal";
import { usePortfolio } from "../../data/PortfolioContext";

const SkillCard = ({ skill, index }) => {
  const { asset } = usePortfolio();
  return (
    <Reveal as="li" index={index} className="card group px-2 py-3 sm:py-4 text-center">
      <img
        src={asset(skill.icon)}
        alt=""
        width="48"
        height="48"
        loading="lazy"
        decoding="async"
        className="mx-auto h-8 w-8 object-contain transition-transform duration-300 ease-out group-hover:scale-110 sm:h-12 sm:w-12"
      />
      <p className="mt-2 sm:mt-3 text-xs font-medium leading-snug text-white sm:text-sm">{skill.label}</p>
    </Reveal>
  );
};

export default SkillCard;
