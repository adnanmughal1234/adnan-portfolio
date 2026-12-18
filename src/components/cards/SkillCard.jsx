import React from "react";
import Reveal from "../ui/Reveal";
import { usePortfolio } from "../../data/PortfolioContext";

const SkillCard = ({ skill, index }) => {
  const { asset } = usePortfolio();
  return (
    <Reveal as="li" index={index} className="card group py-6 text-center">
      <img
        src={asset(skill.icon)}
        alt=""
        width="80"
        height="80"
        loading="lazy"
        decoding="async"
        className="mx-auto h-14 w-14 object-contain transition-transform duration-300 ease-out group-hover:scale-110 sm:h-20 sm:w-20"
      />
      <p className="mt-4 px-2 text-sm font-medium text-white sm:text-base">{skill.label}</p>
    </Reveal>
  );
};

export default SkillCard;
