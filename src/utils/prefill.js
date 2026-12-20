// Cross-component signals for the contact hub.
export const PREFILL_EVENT = "prefill-project";
export const OPEN_FORM_EVENT = "open-contact-form";

// Pre-select a project type in the quote form (and switch to that form).
export const prefillProject = (type) => {
  window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: { type } }));
};

// Switch the contact hub to a given form id and scroll there.
export const openContactForm = (form) => {
  window.dispatchEvent(new CustomEvent(OPEN_FORM_EVENT, { detail: { form } }));
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
};
