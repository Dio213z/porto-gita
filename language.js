"use strict";
(() => {
  const copy = {
    id: {
      "common.skip":"Lewati navigasi", "common.tagline":"STUDENT / CREATIVE CODER",
      "nav.home":"Beranda", "nav.about":"Tentang", "nav.skills":"Kemampuan", "nav.experiments":"Eksperimen", "nav.certificates":"Sertifikat", "nav.contact":"Kontak",
      "hero.role":"Pelajar RPL · Belajar web & pemrograman", "hero.description":"Mencoba ide, menyusun kode,<br>dan menemukan hal baru di setiap langkah.", "hero.explore":"Jelajahi eksperimen ↗", "hero.aboutButton":"Kenali Gita",
      "about.eyebrow":"01 / TENTANG SAYA", "about.title":"Di balik<br><em>layar ini.</em>", "about.description":"Aku Gita Lidia Oktavia, siswi kelas X RPL 3 di SMK Krian 1. Saat ini aku sedang mempelajari dasar pengembangan perangkat lunak dan pembuatan antarmuka web.", "about.nameLabel":"NAMA", "about.classLabel":"KELAS / ABSEN", "about.schoolLabel":"SEKOLAH",
      "skills.eyebrow":"02 / KEMAMPUAN", "skills.title":"Bekal <em>digital.</em>", "skills.rating":"PENILAIAN DIRI / 5 BINTANG", "skills.description":"Teknologi yang sedang kupelajari dan kembangkan.",
      "education.eyebrow":"03 / RIWAYAT PENDIDIKAN", "education.title":"Jejak <em>belajar.</em>", "education.elementary":"01 / SEKOLAH DASAR", "education.junior":"02 / SEKOLAH MENENGAH", "education.vocational":"03 / SEKOLAH KEJURUAN",
      "experiments.eyebrow":"04 / LAB EKSPERIMEN", "experiments.title":"Eksplorasi,<em> karya visual.</em>", "experiments.description":"Eksplorasi ide, antarmuka visual, dan eksperimen kode.",
      "certificates.eyebrow":"05 / DINDING SERTIFIKAT", "certificates.title":"Belajar, lalu <em>bertumbuh.</em>", "certificates.description":"Lihat sertifikat kursus yang telah kuselesaikan.", "certificates.button":"Lihat sertifikat ↗",
      "gallery.back":"← Kembali ke portofolio", "gallery.eyebrow":"05 / DINDING SERTIFIKAT", "gallery.title":"Langkah kecil.<br><em>Pencapaian berarti.</em>", "gallery.description":"Sertifikat kursus yang menjadi bagian dari perjalanan belajarku di dunia web development.", "gallery.subheading":"SOLOLEARN / KURSUS SELESAI", "gallery.sectionTitle":"Sertifikat <em>kursus.</em>", "gallery.count":"02 SERTIFIKAT", "gallery.loading":"Menyiapkan sertifikat…", "gallery.emptyTitle":"Sertifikat akan segera hadir.", "gallery.emptyDescription":"Dokumentasi sertifikat belum dapat ditampilkan.", "gallery.openFull":"Buka gambar penuh ↗",
      "contact.eyebrow":"06 / MARI TERHUBUNG", "contact.title":"Awali dengan<br><em>sebuah halo.</em>", "contact.description":"Terima kasih sudah menjelajahi ruang digitalku.", "contact.whatsapp":"WhatsApp", "contact.instagram":"Instagram", "contact.email":"Email", "contact.linkedin":"LinkedIn",
      "footer.tagline":"Belajar dengan tekun. Berkarya dengan rasa ingin tahu.", "footer.top":"Kembali ke atas ↑"
    },
    en: {
      "common.skip":"Skip navigation", "common.tagline":"STUDENT / CREATIVE CODER",
      "nav.home":"Home", "nav.about":"About", "nav.skills":"Skills", "nav.experiments":"Experiments", "nav.certificates":"Certificates", "nav.contact":"Contact",
      "hero.role":"Vocational student · Learning web development & programming", "hero.description":"Exploring ideas, writing code,<br>and discovering something new at every step.", "hero.explore":"Explore projects ↗", "hero.aboutButton":"Meet Gita",
      "about.eyebrow":"01 / ABOUT ME", "about.title":"Behind the<br><em>screen.</em>", "about.description":"I'm Gita Lidia Oktavia, a grade X RPL 3 student at SMK Krian 1. I'm currently learning the fundamentals of software development and web interface design.", "about.nameLabel":"NAME", "about.classLabel":"CLASS / NUMBER", "about.schoolLabel":"SCHOOL",
      "skills.eyebrow":"02 / SKILL SIGNALS", "skills.title":"Digital <em>toolkit.</em>", "skills.rating":"SELF-RATING / 5 STARS", "skills.description":"Technologies I'm currently learning and developing.",
      "education.eyebrow":"03 / EDUCATION LOG", "education.title":"Learning <em>journey.</em>", "education.elementary":"01 / ELEMENTARY SCHOOL", "education.junior":"02 / JUNIOR HIGH SCHOOL", "education.vocational":"03 / VOCATIONAL SCHOOL",
      "experiments.eyebrow":"04 / EXPERIMENT LAB", "experiments.title":"Exploring <em>visual ideas.</em>", "experiments.description":"Exploring ideas, visual interfaces, and coding experiments.",
      "certificates.eyebrow":"05 / CERTIFICATE WALL", "certificates.title":"Learn, then <em>grow.</em>", "certificates.description":"Explore the course certificates I've earned.", "certificates.button":"View certificates ↗",
      "gallery.back":"← Back to portfolio", "gallery.eyebrow":"05 / CERTIFICATE WALL", "gallery.title":"Small steps.<br><em>Meaningful milestones.</em>", "gallery.description":"Course certificates that are part of my learning journey in web development.", "gallery.subheading":"SOLOLEARN / COMPLETED COURSES", "gallery.sectionTitle":"Course <em>certificates.</em>", "gallery.count":"02 CERTIFICATES", "gallery.loading":"Loading certificates…", "gallery.emptyTitle":"Certificates coming soon.", "gallery.emptyDescription":"Certificate images are not available yet.", "gallery.openFull":"Open full image ↗",
      "contact.eyebrow":"06 / LET'S CONNECT", "contact.title":"Start with<br><em>a hello.</em>", "contact.description":"Thank you for exploring my digital space.", "contact.whatsapp":"WhatsApp", "contact.instagram":"Instagram", "contact.email":"Email", "contact.linkedin":"LinkedIn",
      "footer.tagline":"Designed to learn. Built to explore.", "footer.top":"Back to top ↑"
    }
  };
  const button = document.querySelector(".language-toggle");
  if (!button) return;
  let language = "id";
  try { language = localStorage.getItem("gita-language") === "en" ? "en" : "id"; } catch {}
  function apply(next) {
    language = next === "en" ? "en" : "id";
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach(element => {
      const value = copy[language][element.dataset.i18n];
      if (value !== undefined) element.innerHTML = value;
    });
    button.textContent = language === "id" ? "🇬🇧 English" : "🇮🇩 Bahasa Indonesia";
    button.setAttribute("aria-label", language === "id" ? "Switch website to English" : "Ganti bahasa situs ke Bahasa Indonesia");
    button.setAttribute("aria-pressed", String(language === "en"));
    document.title = language === "id" ? (document.querySelector("#achievement-grid") ? "Sertifikat — Gita Lidia Oktavia" : "Digital Space — Gita Lidia Oktavia") : (document.querySelector("#achievement-grid") ? "Certificates — Gita Lidia Oktavia" : "Digital Space — Gita Lidia Oktavia");
    try { localStorage.setItem("gita-language", language); } catch {}
    window.dispatchEvent(new CustomEvent("portfolio-language-change", { detail: { language } }));
  }
  button.hidden = false;
  button.addEventListener("click", () => apply(language === "id" ? "en" : "id"));
  apply(language);
  window.PortfolioLanguage = { get: () => language, set: apply };
})();
