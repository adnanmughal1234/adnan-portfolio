import { useCallback, useEffect, useRef, useState } from "react";
import { contactFields, contactSettings, emailConfig } from "../config";

const emptyForm = Object.fromEntries(contactFields.map((f) => [f.name, ""]));

const validate = (values) => {
  const errors = {};
  contactFields.forEach(({ name, minLength, pattern, messages }) => {
    const value = values[name].trim();
    if (!value) errors[name] = messages.required;
    else if (minLength && value.length < minLength) errors[name] = messages.minLength;
    else if (pattern && !pattern.test(value)) errors[name] = messages.pattern;
  });
  return errors;
};

/** Form state, validation and EmailJS submission for the contact form. */
export default function useContactForm(recipientName = "") {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const showStatus = (next) => {
    setStatus(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), contactSettings.statusTimeoutMs);
  };

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: "" } : prev));
    setStatus((prev) => (prev === "sending" ? prev : "idle"));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setStatus("sending");

    try {
      const { publicKey, serviceId, templateId, autoReplyTemplateId } = emailConfig;
      if (!publicKey || !serviceId || !templateId) {
        throw new Error("EmailJS is not configured. Check the REACT_APP_EMAILJS_* values in .env");
      }

      // Loaded on demand so the email SDK isn't part of the initial bundle.
      const { default: emailjs } = await import("@emailjs/browser");
      const options = { publicKey };

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: values.name,
          from_email: values.email,
          message: values.message,
          submitted_at: new Date().toLocaleString(),
          to_name: recipientName,
        },
        options,
      );

      if (autoReplyTemplateId) {
        await emailjs.send(
          serviceId,
          autoReplyTemplateId,
          { name: values.name, email: values.email, message: values.message },
          options,
        );
      }

      setValues(emptyForm);
      showStatus("success");
    } catch (err) {
      console.error("Email sending failed:", err);
      showStatus("error");
    }
  };

  return { values, errors, status, handleChange, handleSubmit };
}
