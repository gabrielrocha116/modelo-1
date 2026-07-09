(function () {
  "use strict";

  // 🟢 Inicialização do Lenis Scroll Suave
  const lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });
  function scrollLoop(time) {
    lenis.raf(time);
    requestAnimationFrame(scrollLoop);
  }
  requestAnimationFrame(scrollLoop);

  // Banco de Dados Unificado de Projetos
  const DATABASE = [
    {
      title: "Rede Autos",
      href: "https://supremeweb.com.br/portfolio/rede-autos/",
      img: "https://supremeweb.com.br/wp-content/uploads/2017/02/rede-autos-card-1000x550.png",
      tags: ["Ecossistema", "Data Engine"],
      highlight: true,
    },
    {
      title: "BolsoCheio",
      href: "https://supremeweb.com.br/portfolio/bolsocheio/",
      img: "https://supremeweb.com.br/wp-content/uploads/2017/02/bolsocheio-card--1000x550.png",
      tags: ["Mobile App", "Fintech"],
      highlight: true,
    },
    {
      title: "Curitiba em Buscas",
      href: "https://supremeweb.com.br/portfolio/google-curitiba/",
      img: "https://supremeweb.com.br/wp-content/uploads/2017/02/google-cuririba-card-1100x550.png",
      tags: ["SEO Corporate", "Data Lake"],
      highlight: true,
    },
    {
      title: "Acervos.app",
      href: "https://supremeweb.com.br/portfolio/acervos-app/",
      img: "https://supremeweb.com.br/wp-content/uploads/2017/02/acervos-card-1-1100x550.jpg",
      tags: ["Platform App", "Cloud"],
      highlight: true,
    },
    {
      title: "Comprar Express",
      href: "https://supremeweb.com.br/portfolio/comprar-express/",
      img: "https://supremeweb.com.br/wp-content/uploads/2026/04/comprar-express-card-1000x550.png",
      tags: ["E-Commerce Infrastructure", "UX"],
      highlight: false,
    },
    {
      title: "emcuritiba",
      href: "https://supremeweb.com.br/portfolio/em-curitiba/",
      img: "https://supremeweb.com.br/wp-content/uploads/2026/04/curitiba-card-1000x550.png",
      tags: ["Portal Engine", "Big Data"],
      highlight: false,
    },
    {
      title: "X-Index Brasil",
      href: "https://supremeweb.com.br/portfolio/x-index/",
      img: "https://supremeweb.com.br/wp-content/uploads/2026/04/x-index-card-1000x550.png",
      tags: ["Indexação Em Massa", "SEO"],
      highlight: false,
    },
    {
      title: "Reforma Colchões",
      href: "https://supremeweb.com.br/portfolio/reforma-colchoes/",
      img: "https://supremeweb.com.br/wp-content/uploads/2017/02/reforma-colchoes-card-1-1100x550.png",
      tags: ["Custom ERP Web", "Logística"],
      highlight: false,
    },
    {
      title: "Colchões.app",
      href: "https://supremeweb.com.br/portfolio/colchoes-app/",
      img: "https://supremeweb.com.br/wp-content/uploads/2026/07/colchoes-card--1100x550.jpg",
      tags: ["SaaS Architecture", "Systems"],
      highlight: false,
    },
  ].map((item, index) =>
    Object.assign(item, { uid: `PRJ-${String(index + 1).padStart(3, "0")}` }),
  );

  // 🟢 Gerenciador do Cursor customizado Premium
  const cursor = document.getElementById("custom-cursor");
  if (window.innerWidth > 1024) {
    cursor.style.display = "flex";
    window.addEventListener(
      "mousemove",
      (e) => {
        gsap.to(cursor, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.1,
          ease: "power2.out",
        });
      },
      { passive: true },
    );
  }

  // 🟢 Construtor de Elementos de Card com Física Vetorial e Efeito de Iluminação Interna
  function buildCardElement(project) {
    const li = document.createElement("li");
    const anchor = document.createElement("a");
    anchor.className = "card bento-card-anim";
    anchor.href = project.href;
    anchor.target = "_blank";

    anchor.innerHTML = `
            <div class="card-spotlight"></div>
            <div class="card-media">
              <span class="card-badge">${project.uid}</span>
              <img src="${project.img}" alt="${project.title}" loading="lazy" />
            </div>
            <div class="card-info">
              <span class="card-header-meta">${project.tags[0]}</span>
              <h3 class="card-title">${project.title}</h3>
              <div class="card-tags">
                ${project.tags.map((t) => `<span class="tag-pill">${t}</span>`).join("")}
              </div>
            </div>
          `;

    // Efeitos Físicos 3D Tilt + Efeito Spotlight
    const spotlight = anchor.querySelector(".card-spotlight");
    anchor.addEventListener("mousemove", (e) => {
      const boundary = anchor.getBoundingClientRect();
      const posX = (e.clientX - boundary.left) / boundary.width - 0.5;
      const posY = (e.clientY - boundary.top) / boundary.height - 0.5;

      gsap.to(anchor, {
        rotateX: -posY * 8,
        rotateY: posX * 8,
        transformPerspective: 1200,
        duration: 0.3,
      });
      if (spotlight) {
        spotlight.style.background = `radial-gradient(240px circle at ${e.clientX - boundary.left}px ${e.clientY - boundary.top}px, rgba(255, 255, 255, 0.04), transparent 80%)`;
      }
    });

    anchor.addEventListener("mouseleave", () => {
      gsap.to(anchor, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.6,
        ease: "power3.out",
      });
    });

    // Reações do Cursor Customizado ao passar por cima
    anchor.addEventListener("mouseenter", () => {
      gsap.to(cursor, {
        width: 56,
        height: 56,
        backgroundColor: "var(--text)",
        mixBlendMode: "difference",
        duration: 0.3,
      });
    });
    anchor.addEventListener("mouseleave", () => {
      gsap.to(cursor, {
        width: 8,
        height: 8,
        backgroundColor: "#fff",
        mixBlendMode: "normal",
        duration: 0.3,
      });
    });

    li.appendChild(anchor);
    return li;
  }

  // 🟢 Inicialização do Slider Horizontal de Destaques
  const sliderTrack = document.getElementById("sliderTrack");
  DATABASE.filter((p) => p.highlight).forEach((proj) => {
    const el = buildCardElement(proj);
    sliderTrack.appendChild(el.firstElementChild); // Insere diretamente o nó do card sem o li
  });

  const prevSlide = document.getElementById("prevSlide");
  const nextSlide = document.getElementById("nextSlide");

  if (prevSlide && nextSlide) {
    const getStep = () =>
      sliderTrack.children[0].getBoundingClientRect().width + 32;
    prevSlide.addEventListener("click", () =>
      sliderTrack.scrollBy({ left: -getStep(), behavior: "smooth" }),
    );
    nextSlide.addEventListener("click", () =>
      sliderTrack.scrollBy({ left: getStep(), behavior: "smooth" }),
    );
  }

  // 🟢 Módulo do Arquivo com Filtros Dinâmicos Avançados
  const bentoGrid = document.getElementById("bentoGrid");
  const filterGroup = document.getElementById("filterGroup");
  const archiveSearch = document.getElementById("archiveSearch");
  const archiveSort = document.getElementById("archiveSort");
  const archiveMeta = document.getElementById("archiveMeta");
  const btnLoadMore = document.getElementById("btnLoadMore");
  const loadMoreContainer = document.getElementById("loadMoreContainer");

  const LIMIT_STEP = 6;
  let currentLimit = LIMIT_STEP,
    activeFilter = "Todos",
    searchPhrase = "",
    sortCriterion = "recent";

  // Extrai categorias exclusivas mapeando dados reais
  const dynamicCategories = [
    "Todos",
    ...Array.from(new Set(DATABASE.flatMap((p) => p.tags))).sort(),
  ];
  dynamicCategories.slice(0, 5).forEach((category) => {
    const btn = document.createElement("button");
    btn.className = "filter-pill" + (category === "Todos" ? " active" : "");
    btn.textContent = category;
    btn.addEventListener("click", () => {
      activeFilter = category;
      currentLimit = LIMIT_STEP;
      Array.from(filterGroup.children).forEach((b) =>
        b.classList.toggle("active", b === btn),
      );
      refreshArchiveUI();
    });
    filterGroup.appendChild(btn);
  });

  archiveSearch.addEventListener("input", () => {
    searchPhrase = archiveSearch.value.trim().toLowerCase();
    currentLimit = LIMIT_STEP;
    refreshArchiveUI();
  });
  archiveSort.addEventListener("change", () => {
    sortCriterion = archiveSort.value;
    refreshArchiveUI();
  });
  btnLoadMore.addEventListener("click", () => {
    currentLimit += LIMIT_STEP;
    refreshArchiveUI(true);
  });

  function processFilteredData() {
    let output = DATABASE.filter((item) => {
      const matchFilter =
        activeFilter === "Todos" || item.tags.includes(activeFilter);
      const matchSearch =
        !searchPhrase ||
        item.title.toLowerCase().includes(searchPhrase) ||
        item.tags.some((t) => t.toLowerCase().includes(searchPhrase));
      return matchFilter && matchSearch;
    });

    if (sortCriterion === "az")
      output.sort((a, b) => a.title.localeCompare(b.title));
    else if (sortCriterion === "za")
      output.sort((a, b) => b.title.localeCompare(a.title));
    return output;
  }

  function refreshArchiveUI(isAppend = false) {
    const sortedData = processFilteredData();
    const visibleSubset = sortedData.slice(0, currentLimit);

    archiveMeta.innerHTML = sortedData.length
      ? `PROJETOS FILTRADOS: <strong>${visibleSubset.length}</strong> / <strong>${sortedData.length}</strong>`
      : "NENHUM RESULTADO LOCALIZADO NO ECOSSISTEMA";
    bentoGrid.innerHTML = "";

    if (!sortedData.length) {
      bentoGrid.innerHTML = `<div class="grid-empty-state">// nenhum registro corresponde aos parâmetros fornecidos.</div>`;
    } else {
      visibleSubset.forEach((proj) =>
        bentoGrid.appendChild(buildCardElement(proj)),
      );

      // Ativa o ScrollTrigger de forma performática nos novos cards montados
      ScrollTrigger.batch(".bento-card-anim", {
        onEnter: (batch) =>
          gsap.fromTo(
            batch,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.06,
              ease: "power2.out",
              overwrite: "auto",
            },
          ),
      });
    }

    loadMoreContainer.style.display =
      sortedData.length - visibleSubset.length > 0 ? "flex" : "none";
  }

  // 🟢 Sequência Cinemática de Revelação de Tela (Intro Animation)
  window.addEventListener("DOMContentLoaded", () => {
    const entryTimeline = gsap.timeline();

    entryTimeline
      .to("#navBar", { y: 0, opacity: 1, duration: 1, ease: "power4.out" })
      .from("#heroEyebrow", { opacity: 0, x: -20, duration: 0.6 }, "-=0.4")
      .from(
        "#heroTitle",
        { opacity: 0, y: 30, duration: 0.8, ease: "power3.out" },
        "-=0.4",
      )
      .from("#heroDesc", { opacity: 0, y: 20, duration: 0.8 }, "-=0.6")
      .from(
        ".slider-section",
        { opacity: 0, y: 40, duration: 1, ease: "power4.out" },
        "-=0.5",
      );

    // Movimentos lentos e orgânicos das nebulosas/orbs de fundo
    gsap.to(".glow-1", {
      x: "15vw",
      y: "8vh",
      duration: 12,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
    gsap.to(".glow-2", {
      x: "-10vw",
      y: "-12vh",
      duration: 16,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    refreshArchiveUI();
  });
})();
