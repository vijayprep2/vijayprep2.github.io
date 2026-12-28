const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const shareButton = document.getElementById("share-website");
if (shareButton) {
  shareButton.addEventListener("click", async () => {
    const shareData = {
      title: "Vijay Prep 2",
      text: "Visit Vijay Prep 2 — Learn, Prepare, Excel.",
      url: window.location.href
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        shareButton.querySelector(".feature-copy small").textContent = "Website link copied!";
      } else {
        window.prompt("Copy this website link:", window.location.href);
      }
    } catch (error) {
      if (error.name !== "AbortError") console.error("Sharing failed:", error);
    }
  });
}

// A real visitor counter needs an analytics service and its site ID/API credentials.
// The dashboard intentionally shows dashes until that service is configured.
const subscribeForm = document.getElementById("subscribe-form");
if (subscribeForm) {
  subscribeForm.addEventListener("submit", event => {
    event.preventDefault();
    alert("Thanks! Email subscriptions are not connected yet. Please add an email service before collecting addresses.");
  });
}
