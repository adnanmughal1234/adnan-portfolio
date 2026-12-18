import React from "react";
import { FaBars, FaGithub, FaLinkedin, FaTimes } from "react-icons/fa";
import {
  HiArrowNarrowRight,
  HiOutlineBriefcase,
  HiOutlineChatAlt2,
  HiOutlineCode,
  HiOutlineDocumentText,
  HiOutlineHome,
  HiOutlineMail,
  HiOutlineUser,
} from "react-icons/hi";
import { BsFillPersonLinesFill } from "react-icons/bs";

/** Icon registry: config files refer to icons by these keys. */
const icons = {
  linkedin: FaLinkedin,
  github: FaGithub,
  email: HiOutlineMail,
  resume: BsFillPersonLinesFill,
  menu: FaBars,
  close: FaTimes,
  arrowRight: HiArrowNarrowRight,
  home: HiOutlineHome,
  user: HiOutlineUser,
  code: HiOutlineCode,
  briefcase: HiOutlineBriefcase,
  chat: HiOutlineChatAlt2,
  document: HiOutlineDocumentText,
};

const Icon = ({ name, size = 24, ...rest }) => {
  const Component = icons[name];
  return Component ? <Component size={size} aria-hidden="true" {...rest} /> : null;
};

export default Icon;
