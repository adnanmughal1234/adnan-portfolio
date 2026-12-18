/**
 * Site-wide content. Edit the values here to update text across the portfolio.
 * `{years}` inside any text is replaced with `profile.experienceYears`.
 */
export const profile = {
  name: "Muhammad Adnan",
  shortName: "Adnan",
  role: "SQA Engineer",
  experienceYears: 2,
};

export const meta = {
  title: "Muhammad Adnan | SQA Engineer",
  description:
    "Portfolio of Muhammad Adnan, an SQA Engineer specializing in manual, automation, API and performance testing for web and mobile apps.",
};

export const hero = {
  greeting: "Hi, my name is",
  headline: "I'm an SQA Engineer.",
  intro:
    "I specialize in ensuring the quality, reliability, and performance of web applications through comprehensive testing and analysis. With {years} years of experience in manual and automated QA, I'm passionate about delivering seamless user experiences by identifying issues early, optimizing testing processes, and collaborating closely with development teams to ensure every release meets the highest standards.",
  primaryCta: { label: "View Work", href: "#work" },
  secondaryCta: { label: "Contact Me", href: "#contact" },
};

export const about = {
  title: "About",
  lead: "Hi. I'm Muhammad Adnan, nice to meet you. Please take a look around.",
  body: "I'm an SQA Engineer with {years} years of hands-on experience in ensuring the quality, functionality, and reliability of web and mobile applications. I specialize in designing and executing manual and automated test cases, identifying bugs, and collaborating with development teams to deliver flawless user experiences. Skilled in tools like Selenium, Postman, and JIRA, I'm passionate about maintaining high-quality standards, optimizing test processes, and contributing to products that enhance user satisfaction and performance.",
  highlight: "{years} years",
};

export const footer = {
  text: "Designed & built by Muhammad Adnan",
};

/** Replaces `{years}` placeholders with the configured experience. */
export const fillTemplate = (text) => text.replace(/\{years\}/g, String(profile.experienceYears));
