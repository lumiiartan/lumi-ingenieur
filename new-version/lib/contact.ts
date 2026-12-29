import { site } from "./content/site";

// WhatsApp uses the office mobile number from the original site.
// Set to false if that number is not reachable on WhatsApp.
export const whatsappEnabled = true;

const waNumber = site.phoneHref.replace("tel:+", "");

export function whatsappHref(text = "Guten Tag, ich habe eine Anfrage zu einer Vermessung.") {
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
}

export function mailHref(subject = "Anfrage über die Website", body = "") {
  const query = [`subject=${encodeURIComponent(subject)}`];
  if (body) query.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${site.email}?${query.join("&")}`;
}

export function quoteHref(service?: string) {
  return service ? `/kontakt/?leistung=${service}#anfrage` : "/kontakt/#anfrage";
}

export const phoneDisplay = site.phone;
