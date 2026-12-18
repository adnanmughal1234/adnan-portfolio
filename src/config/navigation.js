/**
 * Navigation and social links.
 * `id` must match a section id rendered in src/App.js.
 * `icon` must be one of the keys in src/components/ui/Icon.jsx.
 */
export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

export const socialLinks = [
  {
    label: "LinkedIn",
    icon: "linkedin",
    href: "https://www.linkedin.com/in/m-adnan3/",
    color: "#0a66c2",
  },
  {
    label: "GitHub",
    icon: "github",
    href: "https://github.com/adnanmughal1234",
    color: "#333333",
  },
  {
    label: "Email",
    icon: "email",
    href: "https://mail.google.com/mail/?view=cm&to=adnanmughal03rgc@gmail.com&su=Portfolio%20Inquiry",
    color: "#2f9e8f",
  },
  {
    label: "Resume",
    icon: "resume",
    href: "https://drive.google.com/file/d/1wk2_qjU_7nCbNSXKuWx7TWFb8kbxMLim/view?usp=sharing",
    color: "#565f69",
  },
];

export const navbar = {
  mobileCta: { label: "Contact Me", href: "#contact" },
  openMenuLabel: "Open menu",
  closeMenuLabel: "Close menu",
};
