export type Enquiry = {
  name: string;
  email: string;
  company: string;
  type: string;
  budget: string;
  timeline: string;
  message: string;
  website: string; // honeypot
};

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const emptyEnquiry: Enquiry = { name: "", email: "", company: "", type: "", budget: "", timeline: "", message: "", website: "" };

/** Shared by the form (instant feedback) and the API route (the real gate). */
export function validateEnquiry(f: Enquiry): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (f.name.trim().length < 2) e.name = "Please tell me your name.";
  else if (f.name.length > 120) e.name = "That name is a little long.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim()) || f.email.length > 200) e.email = "That email doesn't look right.";
  if (!f.type) e.type = "Pick the closest project type.";
  if (!f.budget) e.budget = 'Pick a budget range ("Not sure yet" is fine).';
  if (!f.timeline) e.timeline = "When would you like to start?";
  if (f.message.trim().length < 20) e.message = "A couple of sentences about the project helps (20+ characters).";
  else if (f.message.length > 5000) e.message = "Please keep it under 5,000 characters.";
  if (f.company.length > 200) e.company = "That's a little long.";
  return e;
}
