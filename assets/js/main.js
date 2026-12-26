/* ==========================================================================
   Rudra Joshi Portfolio — Client-Side Interactivity
   1. Mobile Menu Drawer Toggle (Fukasawa #2d2d2d drawer)
   2. Homepage Project Category Filter (re-alternates Left/Right media rows!)
   3. Instant Live Search across all 13 portfolio pages, projects & skills
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Mobile Navigation Drawer Toggle */
  var navToggle = document.querySelector('.nav-toggle');
  var mobileNav = document.getElementById('mobile-navigation');

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = mobileNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  /* 2. Homepage Alternating Media-Text Filter */
  var filterChips = document.querySelectorAll('.filter-chip');
  var showcaseRows = document.querySelectorAll('#showcase-list .media-text');

  if (filterChips.length && showcaseRows.length) {
    filterChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        filterChips.forEach(function (c) {
          c.classList.remove('active');
        });
        chip.classList.add('active');

        var filter = chip.getAttribute('data-filter');
        var visibleIndex = 0;

        showcaseRows.forEach(function (row) {
          var categories = (row.getAttribute('data-category') || '').split(' ');
          var matches = filter === 'all' || categories.indexOf(filter) !== -1;

          row.classList.toggle('hide', !matches);
          if (matches) {
            row.classList.toggle('has-media-on-the-right', visibleIndex % 2 === 1);
            visibleIndex++;
          }
        });
      });
    });
  }

  /* 3. Instant Portfolio Search (works from root and subdirectories) */
  var rootPrefix = document.body.getAttribute('data-root') || './';

  var SEARCH_INDEX = [
    {
      title: 'Rudra Joshi — Home & Overview',
      path: 'index.html',
      meta: 'Overview · B.Tech CS & AI · S-VYASA Bengaluru',
      keywords: 'rudra joshi portfolio home overview statement icpc jee main 99.09 sat 1500 bengaluru tensor svyasa summer 2027'
    },
    {
      title: 'AI Domino — Institutional Risk Terminal',
      path: 'research/ai-domino.html',
      meta: 'Research · Built · Jun–Jul 2026',
      keywords: 'ai domino openai microsoft systemic risk var value at risk 553b sec filings python numpy pandas network lineage'
    },
    {
      title: 'ClinScribe — Voice-First Clinical Notes',
      path: 'projects/clinscribe.html',
      meta: 'Projects · Built · Oct–Nov 2026',
      keywords: 'clinscribe clinical voice ai doctor patient hindi english code switching abdm consent typescript react zod vitest appwrite deepgram sarvam http 401'
    },
    {
      title: 'SOLARIS — Solar Sail Feasibility',
      path: 'research/solaris.html',
      meta: 'Research · Calculated · Nov 2026',
      keywords: 'solaris solar sail feasibility photon momentum 145 un 16 m2 10 kg 1 au ikaros lightsail acs3 torsion balance uncertainty aerospace propulsion'
    },
    {
      title: 'World CanSat Contest 2027 — Team Singularity',
      path: 'projects/cansat.html',
      meta: 'Projects · In Progress · 2026–27',
      keywords: 'world cansat contest 2027 team singularity pocketqube cad 3d printed esp32 bosch bmp xbee telemetry flight software pdr hardware'
    },
    {
      title: 'UPI and the Digital Economy',
      path: 'research/upi-economy.html',
      meta: 'Research · Study · Oct 2026',
      keywords: 'upi digital economy india macroeconomics cagr money velocity clearing merchant fee dpi fy2016 fy2026'
    },
    {
      title: 'DNA as a Long-Term Data Medium',
      path: 'research/dna-storage.html',
      meta: 'Research · Study · Nov 2026',
      keywords: 'dna data storage medium nucleotide encoding error correcting codes reed solomon homopolymer gc content synthesis sequencing bioinformatics'
    },
    {
      title: 'Fluentify AI / Voca & Early Prototypes',
      path: 'projects/fluentify.html',
      meta: 'Projects · Built & Concept · 2026',
      keywords: 'fluentify ai voca english speaking interview voice coach see me socratic introkit concept prototypes'
    },
    {
      title: 'Research Index & Methodology',
      path: 'research.html',
      meta: 'Research · Statement & 5-Label Evidence Rubric',
      keywords: 'research statement methodology evidence assumption lineage failure mode reproducible mathematical modelling'
    },
    {
      title: 'Projects Index',
      path: 'projects.html',
      meta: 'Projects · Systems, Applied AI & Hardware',
      keywords: 'all projects systems applied ai hardware prototypes'
    },
    {
      title: 'Academic Record & Honours',
      path: 'academic-record.html',
      meta: 'JEE 99.09%ile · SAT 1500 · ICPC Regionalist · Olympiads',
      keywords: 'academic record education btech tensor svyasa indirapuram deloitte jee main 99.09 percentile sat 1500 college board acm icpc amritapuri regional vidyarthi vigyan manthan vvm sof nso imo gold medal csi verve relay rush mathletics silico battles goethe zertifikat german hindi english c++ sql linux tableau'
    },
    {
      title: 'Contact & Summer 2027 Placement',
      path: 'contact.html',
      meta: 'Email · GitHub · LinkedIn · Phone',
      keywords: 'contact email rudrajoshi1802 github kookiemochi29 linkedin phone summer 2027 undergraduate research placement'
    }
  ];

  function attachSearch(inputEl, resultsEl) {
    if (!inputEl || !resultsEl) return;

    function renderResults(query) {
      var q = query.trim().toLowerCase();
      if (!q) {
        resultsEl.classList.remove('active');
        resultsEl.innerHTML = '';
        return;
      }

      var tokens = q.split(/\s+/);
      var matches = SEARCH_INDEX.filter(function (item) {
        var haystack = (item.title + ' ' + item.meta + ' ' + item.keywords).toLowerCase();
        return tokens.every(function (t) {
          return haystack.indexOf(t) !== -1;
        });
      });

      if (!matches.length) {
        resultsEl.innerHTML = '<div class="search-empty">No matching pages for "' +
          q.replace(/[<>&"]/g, '') + '".</div>';
        resultsEl.classList.add('active');
        return;
      }

      resultsEl.innerHTML = matches.slice(0, 6).map(function (item) {
        return (
          '<a class="search-result-item" href="' + rootPrefix + item.path + '">' +
            '<span class="search-result-title">' + item.title + '</span>' +
            '<span class="search-result-meta">' + item.meta + '</span>' +
          '</a>'
        );
      }).join('');
      resultsEl.classList.add('active');
    }

    inputEl.addEventListener('input', function () {
      renderResults(inputEl.value);
    });

    inputEl.addEventListener('focus', function () {
      if (inputEl.value.trim()) {
        renderResults(inputEl.value);
      }
    });

    inputEl.form && inputEl.form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstLink = resultsEl.querySelector('a.search-result-item');
      if (firstLink) {
        window.location.href = firstLink.getAttribute('href');
      }
    });

    document.addEventListener('click', function (e) {
      if (!inputEl.contains(e.target) && !resultsEl.contains(e.target)) {
        resultsEl.classList.remove('active');
      }
    });
  }

  attachSearch(
    document.getElementById('sidebar-search-input'),
    document.getElementById('sidebar-search-results')
  );
  attachSearch(
    document.getElementById('mobile-search-input'),
    document.getElementById('mobile-search-results')
  );
})();
