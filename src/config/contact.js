/**
 * Contact form fields and validation (texts like the title / button live in
 * src/data/portfolio.json and are editable from the admin panel).
 */
export const contactSettings = {
  statusTimeoutMs: 5000,
};

export const contactFields = [
  {
    name: "name",
    label: "Your Name",
    type: "text",
    placeholder: "What's your name?",
    autoComplete: "name",
    minLength: 2,
    messages: {
      required: "Name is required",
      minLength: "Name must be at least 2 characters",
    },
  },
  {
    name: "email",
    label: "Your Email",
    type: "email",
    placeholder: "What's your email?",
    autoComplete: "email",
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    messages: {
      required: "Email is required",
      pattern: "Please enter a valid email address",
    },
  },
  {
    name: "message",
    label: "Your Message",
    type: "textarea",
    rows: 5,
    placeholder: "What do you want to say?",
    minLength: 10,
    messages: {
      required: "Message is required",
      minLength: "Message must be at least 10 characters",
    },
  },
];

/** EmailJS settings. Keys are read from .env / .env.local (see README). */
export const emailConfig = {
  publicKey: process.env.REACT_APP_EMAILJS_PUBLIC_KEY,
  serviceId: process.env.REACT_APP_EMAILJS_SERVICE_ID,
  templateId: process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
  autoReplyTemplateId: process.env.REACT_APP_EMAILJS_AUTO_REPLY_ID,
};
