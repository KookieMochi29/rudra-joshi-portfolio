# Rudra Joshi — Academic & Engineering Portfolio

A static, zero-dependency multi-page portfolio modeled directly on the **Fukasawa** academic template.
## Design & Structure

- **Template Layout:** Persistent `280px` white left sidebar (with boxed `3px solid #333` uppercase header, hierarchical visible submenu tree, live search widget, direct links, and sidebar credits) paired with a centered `973px` white sheet (`620px` prose column + `973px` full-card alternating 50/50 media-text showcase rows) over a `#f2f2f2` canvas.
- **Responsive Drawer (`<= 1000px`):** Collapses into a top header bar with a `MENU` button toggling the `#2d2d2d` mobile navigation drawer.
- **Palette & Typography:** `#f2f2f2` canvas, `#ffffff` cards, `#333333` text, `#019EBD` teal-cyan accent, set in `Lato` (`18px / 1.7`).

## Pages

- `index.html` — Overview, dual portrait/workbench header, research bio, and 7 alternating 50/50 wide showcase rows with live domain filtering
- `projects.html` — Categorized index of systems, applied AI, hardware, and early concept prototypes
  - `projects/clinscribe.html` — *ClinScribe: Voice-First Clinical Notes*
  - `projects/cansat.html` — *World CanSat Contest 2027: Team Singularity*
  - `projects/fluentify.html` — *Fluentify AI / Voca & Early Prototypes*
- `research.html` — Research statement, four-pillar methodology, and research studies index
  - `research/ai-domino.html` — *AI Domino: Institutional Risk Terminal*
  - `research/solaris.html` — *SOLARIS: Solar Sail Feasibility*
  - `research/upi-economy.html` — *UPI and the Digital Economy*
  - `research/dna-storage.html` — *DNA as a Long-Term Data Medium*
- `academic-record.html` — Education, standardized examinations (JEE Main 99.09 percentile, SAT 1500/1600), ACM ICPC Asia West Amritapuri Regional 2026 & olympiad honours, Goethe-Zertifikat A1, Deloitte simulations, and 7-domain technical skills matrix
- `contact.html` — Summer 2027 research placement contact directory

## Local Preview

```bash
python3 -m http.server 8123 --directory /Users/kookiemochi29/.gemini/antigravity/scratch/rudra-joshi-portfolio
```

Then open `http://localhost:8123`.
