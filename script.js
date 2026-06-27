const yearEl = document.getElementById("year");
const copyButton = document.getElementById("copyLetter");
const copyStatus = document.getElementById("copyStatus");
const coverLetter = document.getElementById("coverLetter");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

if (window.lucide) {
  window.lucide.createIcons({
    attrs: {
      "stroke-width": 2.2
    }
  });
}

document.querySelectorAll(".navbar-collapse .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = document.querySelector(".navbar-collapse.show");
    if (!menu || !window.bootstrap) return;
    window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});

if (copyButton && coverLetter && copyStatus) {
  copyButton.addEventListener("click", async () => {
    const text = coverLetter.innerText.trim();

    try {
      await navigator.clipboard.writeText(text);
      copyStatus.textContent = "Cover letter copied to clipboard.";
    } catch (error) {
      copyStatus.textContent = "Select the cover letter text and copy it manually.";
    }

    window.setTimeout(() => {
      copyStatus.textContent = "";
    }, 4000);
  });
}
