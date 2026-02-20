const WHATSAPP_NUMBER = "919342204450";
const BUSINESS_NAME = "Kōhī";

function waUrl(message) {
  const text = encodeURIComponent(message);
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + text;
}

function setWhatsAppLinks() {
  const baseMsg = "Hi " + BUSINESS_NAME + "! I would like to know more.";
  const ids = ["waFab", "waLinkBtn", "waLinkTop"];

  ids.forEach(function(id) {
    const el = document.getElementById(id);
    if (el) {
      el.href = waUrl(baseMsg);
    }
  });
}

setWhatsAppLinks();