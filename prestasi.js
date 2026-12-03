"use strict";
(() => {
  const grid = document.querySelector("#achievement-grid");
  const status = document.querySelector("#gallery-status");
  const empty = document.querySelector("#achievement-empty");
  const viewer = document.querySelector("#achievement-viewer");
  const viewerImage = document.querySelector("#viewer-image");
  let opener;
  let shown = 0;
  const titles = { 1: "Introduction to HTML", 2: "Introduction to CSS" };
  const english = () => document.documentElement.lang === "en";
  document.querySelector("#close-viewer").addEventListener("click", () => viewer.close());
  viewer.addEventListener("close", () => opener?.focus());
  viewer.addEventListener("click", event => {
    const box = viewer.getBoundingClientRect();
    if (event.target === viewer && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) viewer.close();
  });
  function loadImage(path) {
    return new Promise(resolve => { const image = new Image(); image.onload = () => resolve(image); image.onerror = () => resolve(null); image.src = path; });
  }
  function addCard(image, file) {
    const number = Number(file.match(/^prestasi([1-9]\d*)\./i)[1]);
    const title = titles[number] || (english() ? "Certificate " + number : "Sertifikat " + number);
    const article = document.createElement("article"); article.className = "achievement-card";
    const button = document.createElement("button"); button.type = "button"; button.className = "achievement-open";
    button.setAttribute("aria-label", (english() ? "Preview " : "Pratinjau ") + title);
    image.alt = (english() ? "Course certificate: " : "Sertifikat kursus: ") + title + " — Gita Lidia Oktavia";
    image.decoding = "async";
    const frame = document.createElement("div"); frame.className = "achievement-image"; frame.append(image);
    const caption = document.createElement("div"); caption.className = "achievement-caption";
    const heading = document.createElement("h2"); heading.textContent = title;
    const hint = document.createElement("span"); hint.textContent = english() ? "Preview ↗" : "Perbesar ↗";
    caption.append(heading, hint); button.append(frame, caption);
    button.addEventListener("click", () => {
      opener = button; document.querySelector("#viewer-title").textContent = title;
      viewerImage.src = image.src; viewerImage.alt = image.alt;
      document.querySelector("#original-image").href = image.src;
      viewer.showModal();
    });
    article.append(button); grid.append(article); shown++;
    status.textContent = shown + (english() ? " certificates" : " sertifikat");
  }
  async function populate() {
    const data = window.PRESTASI_DATA;
    if (data?.generated && Array.isArray(data.files)) {
      const files = data.files.filter(file => /^prestasi[1-9]\d*\.(png|jpe?g)$/i.test(file));
      for (let offset = 0; offset < files.length; offset += 6) {
        const batch = files.slice(offset, offset + 6);
        const images = await Promise.all(batch.map(file => loadImage("asset/" + file)));
        images.forEach((image, index) => { if (image) addCard(image, batch[index]); });
      }
      if (shown < files.length) status.textContent = shown + (english() ? " certificates · Some images could not be loaded. Refresh the page." : " sertifikat · Beberapa gambar tidak dapat dimuat. Muat ulang halaman.");
    } else {
      for (let number = 1; ; number++) {
        let found = false;
        for (const extension of ["png", "jpg", "jpeg", "PNG", "JPG", "JPEG"]) {
          const file = "prestasi" + number + "." + extension;
          const image = await loadImage("asset/" + file);
          if (image) { addCard(image, file); found = true; break; }
        }
        if (!found) break;
      }
    }
    grid.setAttribute("aria-busy", "false"); empty.hidden = shown > 0;
    if (!shown) status.textContent = english() ? "No certificates are available to display." : "Belum ada sertifikat yang dapat ditampilkan.";
  }
  populate().catch(() => {
    grid.setAttribute("aria-busy", "false"); empty.hidden = shown > 0;
    status.textContent = english() ? "Certificates could not be loaded. Please refresh the page." : "Sertifikat belum selesai dimuat. Coba segarkan halaman.";
  });
  window.addEventListener("portfolio-language-change", () => {
    const cards = [...grid.querySelectorAll(".achievement-card")];
    cards.forEach((card, index) => {
      const number = index + 1; const title = titles[number] || (english() ? "Certificate " + number : "Sertifikat " + number);
      const heading = card.querySelector("h2"); if (heading) heading.textContent = title;
      const hint = card.querySelector(".achievement-caption span"); if (hint) hint.textContent = english() ? "Preview ↗" : "Perbesar ↗";
    });
    if (shown) status.textContent = shown + (english() ? " certificates" : " sertifikat");
  });
})();
