/* =====================================================================
   SITE CONTENT — edit this file to change everything on the website.
   ---------------------------------------------------------------------
   • Text: replace the placeholder strings below.
   • Images: put files in /images and reference them, e.g. "images/work-01.jpg".
     If an image is left empty (""), a framed placeholder is shown instead.
   ===================================================================== */

const SITE = {
  artistName: "LUTHOMBABALA",
  tagline: "Painter · Visual Artist",
  logoText: "LUTHOMBABALA",            // shown top-left; or set logoImage
  logoImage: "",                        // e.g. "images/logo.png"
  heroImage: "",                        // large homepage artwork, e.g. "images/hero.jpg"
  heroQuote: "Art is the light that remains when everything else falls silent.",
  heroQuoteAuthor: "— Luthombabala",    // replace with a real quote from the artist

  social: {
    instagram: "https://www.instagram.com/luthombabala_art/",
    facebook:  "https://www.facebook.com/luthombabala_art", // ⚠ verify the exact Facebook URL
  },

  contact: {
    email: "hello@example.com",         // ⚠ replace
    phone: "",
    studio: "Studio location — City, Country",
    note: "For commissions, exhibitions and acquisitions, please get in touch.",
  },

  /* ---------------- BIOGRAPHY ---------------- */
  biography: {
    portrait: "",                       // e.g. "images/artist-portrait.jpg"
    paragraphs: [
      "Luthombabala is a visual artist whose work explores the human figure, light and shadow, memory and identity. (Replace this text with the artist's real biography.)",
      "Born in [City, Country], the artist began drawing at an early age and developed a practice rooted in [technique / medium — e.g. oil on canvas, charcoal, mixed media].",
      "Their work has been shown in [exhibitions / galleries] and is held in private collections in [countries].",
    ],
  },

  /* ---------------- GALLERY ----------------
     Copy one block per artwork. category is used for the filter buttons. */
  gallery: [
    { title: "Untitled I",   year: "2026", medium: "Oil on canvas",   size: "100 × 80 cm",  category: "Paintings", image: "" },
    { title: "Untitled II",  year: "2026", medium: "Oil on canvas",   size: "120 × 90 cm",  category: "Paintings", image: "" },
    { title: "Untitled III", year: "2025", medium: "Charcoal on paper", size: "70 × 50 cm", category: "Drawings",  image: "" },
    { title: "Untitled IV",  year: "2025", medium: "Oil on canvas",   size: "150 × 100 cm", category: "Paintings", image: "" },
    { title: "Untitled V",   year: "2025", medium: "Graphite on paper", size: "42 × 30 cm", category: "Drawings",  image: "" },
    { title: "Untitled VI",  year: "2024", medium: "Mixed media",     size: "90 × 90 cm",   category: "Mixed media", image: "" },
    { title: "Untitled VII", year: "2024", medium: "Oil on canvas",   size: "80 × 60 cm",   category: "Paintings", image: "" },
    { title: "Untitled VIII",year: "2024", medium: "Charcoal on paper", size: "60 × 45 cm", category: "Drawings",  image: "" },
    { title: "Untitled IX",  year: "2023", medium: "Mixed media",     size: "100 × 70 cm",  category: "Mixed media", image: "" },
  ],

  /* ---------------- CRITICS / TEXTS ---------------- */
  critics: [
    { author: "Critic name", source: "Publication / Catalogue, 2026",
      text: "Replace with a critical text or review about the artist's work." },
    { author: "Curator name", source: "Exhibition catalogue, 2025",
      text: "Another quotation or excerpt about the work." },
  ],

  /* ---------------- EXHIBITIONS ---------------- */
  exhibitions: [
    { year: "2026", title: "Exhibition title", venue: "Gallery name", city: "City, Country", type: "Solo" },
    { year: "2025", title: "Exhibition title", venue: "Museum / Fair", city: "City, Country", type: "Group" },
    { year: "2024", title: "Exhibition title", venue: "Gallery name", city: "City, Country", type: "Group" },
  ],

  /* ---------------- PRESS ---------------- */
  press: [
    { title: "Article headline", outlet: "Magazine / Newspaper", date: "2026", url: "#" },
    { title: "Interview with the artist", outlet: "TV / Podcast / Blog", date: "2025", url: "#" },
  ],

  /* ---------------- NEWS ---------------- */
  news: [
    { date: "December 2026", title: "New work in progress",
      text: "Short update — e.g. a new painting, a commission, or an upcoming show.", image: "" },
    { date: "November 2026", title: "Upcoming exhibition",
      text: "Announce dates, venue and opening night here.", image: "" },
  ],
};
