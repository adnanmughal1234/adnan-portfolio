import React from "react";
import {
  FaBars,
  FaBehance,
  FaDev,
  FaDribbble,
  FaFacebook,
  FaGithub,
  FaGitlab,
  FaInstagram,
  FaLinkedin,
  FaMedium,
  FaStackOverflow,
  FaTimes,
  FaTwitter,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import {
  HiArrowNarrowRight,
  HiOutlineAcademicCap,
  HiOutlineBadgeCheck,
  HiOutlineBriefcase,
  HiOutlineChatAlt2,
  HiOutlineClipboardCheck,
  HiOutlineCode,
  HiOutlineCog,
  HiOutlineDeviceMobile,
  HiOutlineDocumentText,
  HiOutlineDownload,
  HiOutlineExternalLink,
  HiOutlineGlobeAlt,
  HiOutlineHome,
  HiOutlineLightningBolt,
  HiOutlineLocationMarker,
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineRefresh,
  HiOutlineServer,
  HiOutlineUser,
} from "react-icons/hi";
import { BsBug, BsFillPersonLinesFill } from "react-icons/bs";

/** Icon registry: portfolio data refers to icons by these keys. */
const icons = {
  linkedin: FaLinkedin,
  github: FaGithub,
  gitlab: FaGitlab,
  twitter: FaTwitter,
  instagram: FaInstagram,
  facebook: FaFacebook,
  youtube: FaYoutube,
  dribbble: FaDribbble,
  behance: FaBehance,
  medium: FaMedium,
  dev: FaDev,
  stackoverflow: FaStackOverflow,
  whatsapp: FaWhatsapp,
  email: HiOutlineMail,
  phone: HiOutlinePhone,
  website: HiOutlineGlobeAlt,
  resume: BsFillPersonLinesFill,
  menu: FaBars,
  close: FaTimes,
  arrowRight: HiArrowNarrowRight,
  home: HiOutlineHome,
  user: HiOutlineUser,
  about: HiOutlineUser,
  code: HiOutlineCode,
  skills: HiOutlineCode,
  briefcase: HiOutlineBriefcase,
  work: HiOutlineBriefcase,
  experience: HiOutlineBadgeCheck,
  education: HiOutlineAcademicCap,
  chat: HiOutlineChatAlt2,
  contact: HiOutlineChatAlt2,
  document: HiOutlineDocumentText,
  download: HiOutlineDownload,
  external: HiOutlineExternalLink,
  location: HiOutlineLocationMarker,
  automation: HiOutlineCog,
  api: HiOutlineServer,
  performance: HiOutlineLightningBolt,
  testing: HiOutlineClipboardCheck,
  mobile: HiOutlineDeviceMobile,
  bug: BsBug,
  cycle: HiOutlineRefresh,
};

/** Icons offered for social links in the admin panel. */
export const SOCIAL_ICONS = [
  "linkedin",
  "github",
  "gitlab",
  "email",
  "resume",
  "website",
  "twitter",
  "instagram",
  "facebook",
  "youtube",
  "dribbble",
  "behance",
  "medium",
  "dev",
  "stackoverflow",
  "whatsapp",
  "phone",
];

/** Icons offered for automation cards and skill groups in the admin panel. */
export const TOPIC_ICONS = [
  "automation",
  "api",
  "performance",
  "testing",
  "mobile",
  "code",
  "document",
  "bug",
  "cycle",
];

const Icon = ({ name, size = 24, ...rest }) => {
  const Component = icons[name];
  return Component ? <Component size={size} aria-hidden="true" {...rest} /> : null;
};

export default Icon;
