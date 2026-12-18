import bioStarks from "../assets/projects/biostarks.webp";
import survey from "../assets/projects/adeeb-survey.webp";
import vehicleReport from "../assets/projects/vehiclereport-me.webp";
import beeWell from "../assets/projects/beewellapp-com.webp";
import yogaWithEmilia from "../assets/projects/yogawithemilia-com.webp";
import mamus from "../assets/projects/mamus-co-uk.webp";
import learnQuraan from "../assets/projects/learnquraan-co-uk.webp";
import gccMarketing from "../assets/projects/gcc-marketing-com.webp";

/**
 * Work section. Screenshots live in src/assets/projects (prefer .webp,
 * ~800px wide). Leave `github` empty to hide the Code button.
 */
export const workSection = {
  title: "Work",
  subtitle: "Check out some of my recent work:",
  liveLabel: "Live",
  codeLabel: "Code",
};

export const projects = [
  {
    id: "biostarks",
    name: "BioStarks Results Portal",
    image: bioStarks,
    github: "",
    live: "https://results.biostarks.com/welcome",
  },
  {
    id: "survey",
    name: "Survey Project",
    image: survey,
    github: "",
    live: "https://survey-project-five.vercel.app/",
  },
  {
    id: "vehicle-report",
    name: "Vehicle Report",
    image: vehicleReport,
    github: "",
    live: "https://vehiclereport.me/",
  },
  {
    id: "beewell",
    name: "BeeWell App",
    image: beeWell,
    github: "",
    live: "https://beewellapp.com/",
  },
  {
    id: "yoga-with-emilia",
    name: "Yoga With Emilia",
    image: yogaWithEmilia,
    github: "",
    live: "https://yogawithemilia.com/",
  },
  {
    id: "mamus",
    name: "Mamus UK",
    image: mamus,
    github: "",
    live: "https://mamus.co.uk/",
  },
  {
    id: "learn-quraan",
    name: "Learn Quraan UK",
    image: learnQuraan,
    github: "",
    live: "https://www.learnquraan.co.uk/",
  },
  {
    id: "gcc-marketing",
    name: "GCC Marketing",
    image: gccMarketing,
    github: "",
    live: "https://www.gcc-marketing.com/",
  },
];
