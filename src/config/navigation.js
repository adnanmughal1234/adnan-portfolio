/**
 * Navigation and social links.
 * `id` must match a section id rendered in src/App.js.
 * `icon` must be one of the keys in src/components/ui/Icon.jsx.
 * `color` is the hover glow of each icon in the desktop social dock.
 */
export const navLinks = [
  { id: "home", label: "Home", icon: "home" },
  { id: "about", label: "About", icon: "user" },
  { id: "skills", label: "Skills", icon: "code" },
  { id: "work", label: "Work", icon: "briefcase" },
  { id: "contact", label: "Contact", icon: "chat" },
];

export const socialLinks = [
  {
    label: "LinkedIn",
    icon: "linkedin",
    href: "https://www.linkedin.com/in/m-adnan3/",
    color: "#3b9cff",
  },
  {
    label: "GitHub",
    icon: "github",
    href: "https://github.com/adnanmughal1234",
    color: "#e6edf3",
  },
  {
    label: "Email",
    icon: "email",
    href: "https://mail.google.com/mail/?view=cm&to=adnanmughal03rgc@gmail.com&su=Portfolio%20Inquiry",
    color: "#2dd4bf",
  },
  {
    label: "Resume",
    icon: "resume",
    href: "https://drive.google.com/file/d/1wk2_qjU_7nCbNSXKuWx7TWFb8kbxMLim/view?usp=sharing",
    color: "#a78bfa",
  },
];

export const navbar = {
  mobileCta: { label: "Contact Me", href: "#contact" },
  /** Button on the right of the desktop navbar. Set to null to hide it. */
  resumeCta: {
    label: "Resume",
    href: "https://drive.google.com/file/d/1wk2_qjU_7nCbNSXKuWx7TWFb8kbxMLim/view?usp=sharing",
  },
  openMenuLabel: "Open menu",
  closeMenuLabel: "Close menu",
};
