// Configure the numeric Apple ID after the Colix listing is reachable.
const appStoreID = null;

if (/^\d{7,}$/.test(String(appStoreID))) {
  for (const link of document.querySelectorAll("[data-store-link]")) {
    link.href = "https://apps.apple.com/app/id" + appStoreID;
    link.hidden = false;
  }
  for (const status of document.querySelectorAll("[data-store-status]")) {
    status.hidden = true;
  }
}
