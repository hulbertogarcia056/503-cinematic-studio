(() => {
  'use strict';

  const DAILYMOTION_CHANNEL_URL = 'https://www.dailymotion.com/user/503CinemaStudios';
  const STORAGE_KEY = 'studio503_custom_movies_v1';

  const COLLECTIONS = [
    {
      id: 'dramas-familiares',
      name: 'Dramas Familiares',
      kicker: 'Colección I',
      subtitle: 'Vínculos, memoria y emociones que atraviesan generaciones.'
    },
    {
      id: 'accion-y-aventura',
      name: 'Acción y Aventura',
      kicker: 'Colección II',
      subtitle: 'Travesías límite, suspenso y adrenalina en estado puro.'
    },
    {
      id: 'ciencia-ficcion',
      name: 'Ciencia Ficción',
      kicker: 'Colección III',
      subtitle: 'Mundos futuros, horizontes cósmicos y dilemas humanos.'
    },
    {
      id: 'documentales',
      name: 'Documentales',
      kicker: 'Colección IV',
      subtitle: 'Miradas reales sobre nuestra tierra, su gente y su cultura.'
    }
  ];

  const DEFAULT_MOVIES = [
    // Dramas Familiares
    {
      id: 'raices-de-ceniza',
      title: 'Raíces de Ceniza',
      collection: 'dramas-familiares',
      year: 2026,
      duration: '1 h 52 min',
      format: '4K',
      director: 'Elena Morales',
      poster: 'assets/img/poster-drama-1.jpg',
      synopsis: 'Tras diez años lejos de casa, Camila regresa a la vieja casona colonial de su madre para venderla, pero los secretos guardados bajo la ceiba del patio transformarán su despedida en un reencuentro decisivo.',
      watchUrl: DAILYMOTION_CHANNEL_URL
    },
    {
      id: 'cartas-bajo-la-lluvia',
      title: 'Cartas Bajo la Lluvia',
      collection: 'dramas-familiares',
      year: 2025,
      duration: '1 h 44 min',
      format: 'HD',
      director: 'Mateo Valdivia',
      poster: 'assets/img/poster-drama-2.jpg',
      synopsis: 'En un pueblo de montaña envuelto en neblina, un padre viudo y su hijo de nueve años recorren las calles empedradas entregando cartas olvidadas que revelan nuevas formas de sanar el pasado.',
      watchUrl: DAILYMOTION_CHANNEL_URL
    },
    {
      id: 'la-mesa-del-domingo',
      title: 'La Mesa del Domingo',
      collection: 'dramas-familiares',
      year: 2025,
      duration: '1 h 38 min',
      format: '4K',
      director: 'Sofía Castellanos',
      poster: 'assets/img/poster-drama-3.jpg',
      synopsis: 'Tres generaciones se reúnen alrededor de la mesa familiar por primera vez en años. Entre recetas heredadas, silencios y confesiones, descubrirán qué significa realmente pertenecer.',
      watchUrl: DAILYMOTION_CHANNEL_URL
    },

    // Acción y Aventura
    {
      id: 'horizonte-de-fuego',
      title: 'Horizonte de Fuego',
      collection: 'accion-y-aventura',
      year: 2026,
      duration: '2 h 04 min',
      format: '4K',
      director: 'Diego Santamaría',
      poster: 'assets/img/poster-action-1.jpg',
      synopsis: 'Cuando una erupción inesperada aísla a un equipo científico en la cordillera volcánica, un rescatista solitario deberá cruzar ríos de ceniza y roca viva antes del anochecer.',
      watchUrl: DAILYMOTION_CHANNEL_URL
    },
    {
      id: 'codigo-volcan',
      title: 'Código Volcán',
      collection: 'accion-y-aventura',
      year: 2025,
      duration: '1 h 56 min',
      format: '4K',
      director: 'Andrés Salgado',
      poster: 'assets/img/poster-action-2.jpg',
      synopsis: 'Bajo una tormenta costera interminable, un ex piloto de escape acepta una última entrega nocturna que lo atrapa en una persecución de alto riesgo a lo largo de la carretera del litoral.',
      watchUrl: DAILYMOTION_CHANNEL_URL
    },
    {
      id: 'el-ultimo-sendero',
      title: 'El Último Sendero',
      collection: 'accion-y-aventura',
      year: 2026,
      duration: '1 h 49 min',
      format: 'HD',
      director: 'Valeria Mendoza',
      poster: 'assets/img/poster-action-3.jpg',
      synopsis: 'Dos cartógrafos se internan en un cañón selvático inexplorado siguiendo el mapa de un antiguo puente colgante, enfrentando la fuerza indomable de la naturaleza y su propia ambición.',
      watchUrl: DAILYMOTION_CHANNEL_URL
    },

    // Ciencia Ficción
    {
      id: 'orbita-silenciosa',
      title: 'Órbita Silenciosa',
      collection: 'ciencia-ficcion',
      year: 2026,
      duration: '2 h 11 min',
      format: '4K',
      director: 'Lucía Herrera',
      poster: 'assets/img/poster-scifi-1.jpg',
      synopsis: 'Al quedar desconectada la estación orbital Helios-9, la ingeniera de vuelo Clara Vega queda suspendida en el vacío con noventa minutos de oxígeno para descifrar una transmisión imposible.',
      watchUrl: DAILYMOTION_CHANNEL_URL
    },
    {
      id: 'ecos-del-manana',
      title: 'Ecos del Mañana',
      collection: 'ciencia-ficcion',
      year: 2025,
      duration: '2 h 02 min',
      format: '4K',
      director: 'Gabriel Montoya',
      poster: 'assets/img/poster-scifi-2.jpg',
      synopsis: 'En una metrópolis cubierta por lluvia perpetua donde los recuerdos se archivan como moneda, un investigador descubre una memoria sintética que pertenece a alguien que todavía no ha nacido.',
      watchUrl: DAILYMOTION_CHANNEL_URL
    },
    {
      id: 'sol-de-obsidiana',
      title: 'Sol de Obsidiana',
      collection: 'ciencia-ficcion',
      year: 2026,
      duration: '1 h 58 min',
      format: '4K',
      director: 'Renata Alvarado',
      poster: 'assets/img/poster-scifi-3.jpg',
      synopsis: 'Durante un eclipse total sobre un desierto de arena negra, un monolito milenario despierta una señal electromagnética que obliga a una expedición solitaria a reescribir la historia humana.',
      watchUrl: DAILYMOTION_CHANNEL_URL
    },

    // Documentales
    {
      id: 'voces-del-pacifico',
      title: 'Voces del Pacífico',
      collection: 'documentales',
      year: 2025,
      duration: '1 h 26 min',
      format: '4K',
      director: 'Carlos Pineda',
      poster: 'assets/img/poster-doc-1.jpg',
      synopsis: 'Un retrato íntimo de las familias pescadoras que zarpan antes del amanecer entre los acantilados volcánicos del Pacífico, preservando saberes ancestrales frente a un océano cambiante.',
      watchUrl: DAILYMOTION_CHANNEL_URL
    },
    {
      id: 'tras-el-lente',
      title: 'Tras el Lente: Crónicas del Horizonte',
      collection: 'documentales',
      year: 2026,
      duration: '1 h 34 min',
      format: '4K',
      director: '503 Cinematic Studio',
      poster: 'assets/img/poster-doc-2.jpg',
      synopsis: 'Seguimos de cerca a cineastas independientes de Latinoamérica que escalan cumbres y atraviesan tormentas con una sola cámara para contar las historias que el mundo aún no ha visto.',
      watchUrl: DAILYMOTION_CHANNEL_URL
    },
    {
      id: 'tierra-viva',
      title: 'Tierra Viva',
      collection: 'documentales',
      year: 2026,
      duration: '1 h 29 min',
      format: '4K',
      director: 'Mariana Escobar',
      poster: 'assets/img/poster-doc-3.jpg',
      synopsis: 'Un viaje visual por los bosques nubosos y volcanes activos de Centroamérica, revelando la extraordinaria biodiversidad que florece entre la neblina, la lluvia y el fuego subterráneo.',
      watchUrl: DAILYMOTION_CHANNEL_URL
    }
  ];

  // Estado de la aplicación
  let customMovies = loadCustomMovies();
  let activeCollection = 'todas';
  let searchQuery = '';
  let uploadedPosterDataUrl = '';
  let activeDetailMovieId = null;
  let lastFocusedElement = null;
  let toastTimer = null;

  // Referencias del DOM
  const catalogRoot = document.getElementById('catalog-root');
  const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
  const headerJumpLinks = Array.from(document.querySelectorAll('.header-nav-link'));
  const searchInput = document.getElementById('movie-search-input');
  const searchClearBtn = document.getElementById('search-clear-btn');

  // Modal Agregar película
  const addModal = document.getElementById('add-movie-modal');
  const openAddButtons = [
    document.getElementById('open-add-movie-btn'),
    document.getElementById('hero-add-movie-btn')
  ].filter(Boolean);
  const closeAddModalBtn = document.getElementById('close-add-modal-btn');
  const cancelAddModalBtn = document.getElementById('cancel-add-modal-btn');
  const addMovieForm = document.getElementById('add-movie-form');
  const titleInput = document.getElementById('movie-title-input');
  const collectionSelect = document.getElementById('movie-collection-select');
  const yearInput = document.getElementById('movie-year-input');
  const durationInput = document.getElementById('movie-duration-input');
  const directorInput = document.getElementById('movie-director-input');
  const synopsisInput = document.getElementById('movie-synopsis-input');
  const watchUrlInput = document.getElementById('movie-watch-url-input');
  const posterFileInput = document.getElementById('movie-poster-file');
  const fileUploadLabel = document.getElementById('file-upload-label');
  const posterUrlInput = document.getElementById('movie-poster-url-input');
  const addMovieError = document.getElementById('add-movie-error');
  const previewImg = document.getElementById('poster-preview-img');
  const previewCollection = document.getElementById('preview-collection');
  const previewTitle = document.getElementById('preview-title');

  // Modal Detalle de película
  const detailModal = document.getElementById('detail-movie-modal');
  const closeDetailModalBtn = document.getElementById('close-detail-modal-btn');
  const detailPosterImg = document.getElementById('detail-poster-img');
  const detailCollection = document.getElementById('detail-collection');
  const detailTitle = document.getElementById('detail-movie-title');
  const detailMeta = document.getElementById('detail-meta');
  const detailSynopsis = document.getElementById('detail-synopsis');
  const detailDirector = document.getElementById('detail-director');
  const detailWatchLink = document.getElementById('detail-watch-link');
  const detailDeleteBtn = document.getElementById('detail-delete-btn');

  // Toast y pie de página
  const toastEl = document.getElementById('app-toast');
  const footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }

  function loadCustomMovies() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCustomMovies(movies) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
      return true;
    } catch {
      return false;
    }
  }

  function getAllMovies() {
    return [...customMovies, ...DEFAULT_MOVIES];
  }

  function getCollectionName(collectionId) {
    const found = COLLECTIONS.find((c) => c.id === collectionId);
    return found ? found.name : 'Colección';
  }

  function isValidHttpUrl(value) {
    try {
      const parsed = new URL(value);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  }

  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  }

  function updateTabCounts() {
    const all = getAllMovies();
    const totalEl = document.getElementById('count-todas');
    if (totalEl) totalEl.textContent = String(all.length);

    COLLECTIONS.forEach((col) => {
      const countEl = document.getElementById(`count-${col.id}`);
      if (countEl) {
        const count = all.filter((m) => m.collection === col.id).length;
        countEl.textContent = String(count);
      }
    });
  }

  function setActiveCollection(collectionId) {
    activeCollection = collectionId;
    tabButtons.forEach((btn) => {
      const isSelected = btn.dataset.filter === collectionId;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });
    headerJumpLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.jump === collectionId);
    });
    renderCatalog();
  }

  function createPlayIconSvg() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'btn-icon');
    svg.setAttribute('viewBox', '0 0 20 20');
    svg.setAttribute('fill', 'currentColor');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M6.3 4.2a1 1 0 0 1 1.5-.86l8.8 5.8a1 1 0 0 1 0 1.72l-8.8 5.8A1 1 0 0 1 6.3 15.8V4.2Z');
    svg.appendChild(path);
    return svg;
  }

  function createMovieCard(movie) {
    const article = document.createElement('article');
    article.className = 'movie-card';
    article.dataset.movieId = movie.id;

    // Portada interactiva (abre el detalle)
    const posterBtn = document.createElement('button');
    posterBtn.type = 'button';
    posterBtn.className = 'movie-poster-trigger';
    posterBtn.setAttribute('aria-label', `Ver sinopsis y detalles de ${movie.title}`);
    posterBtn.addEventListener('click', () => openDetailModal(movie));

    const img = document.createElement('img');
    img.className = 'movie-poster-img';
    img.src = movie.poster || 'assets/img/logo-503.jpg';
    img.alt = `Portada de ${movie.title}`;
    img.loading = 'lazy';
    img.addEventListener('error', () => {
      if (!img.dataset.fallbackApplied) {
        img.dataset.fallbackApplied = 'true';
        img.src = generateStudioPosterDataUrl(movie.title, getCollectionName(movie.collection), movie.year);
      }
    });

    const scrim = document.createElement('div');
    scrim.className = 'movie-poster-scrim';
    scrim.setAttribute('aria-hidden', 'true');

    const badges = document.createElement('div');
    badges.className = 'poster-badges';

    const formatBadge = document.createElement('span');
    formatBadge.className = 'poster-format';
    formatBadge.textContent = movie.format || 'HD';
    badges.appendChild(formatBadge);

    if (movie.isCustom) {
      const customBadge = document.createElement('span');
      customBadge.className = 'poster-custom-tag';
      customBadge.textContent = 'Agregada';
      badges.appendChild(customBadge);
    }

    posterBtn.append(img, scrim, badges);

    // Cuerpo de la tarjeta
    const body = document.createElement('div');
    body.className = 'movie-body';

    const meta = document.createElement('div');
    meta.className = 'movie-meta';
    meta.textContent = `${movie.year || 2026} · ${movie.duration || '1 h 45 min'}`;

    const title = document.createElement('h3');
    title.className = 'movie-title';
    title.textContent = movie.title;

    const synopsis = document.createElement('p');
    synopsis.className = 'movie-synopsis';
    synopsis.textContent = movie.synopsis || 'Una historia original seleccionada para el universo de 503 Cinematic Studio.';

    const actions = document.createElement('div');
    actions.className = 'movie-actions';

    const watchLink = document.createElement('a');
    watchLink.className = 'btn btn-gold movie-watch-btn';
    watchLink.href = isValidHttpUrl(movie.watchUrl) ? movie.watchUrl : DAILYMOTION_CHANNEL_URL;
    watchLink.target = '_blank';
    watchLink.rel = 'noopener noreferrer';
    watchLink.appendChild(createPlayIconSvg());
    const watchText = document.createElement('span');
    watchText.textContent = 'Ver ahora';
    watchLink.appendChild(watchText);

    const infoBtn = document.createElement('button');
    infoBtn.type = 'button';
    infoBtn.className = 'movie-info-btn';
    infoBtn.textContent = 'Detalles';
    infoBtn.addEventListener('click', () => openDetailModal(movie));

    actions.append(watchLink, infoBtn);
    body.append(meta, title, synopsis, actions);
    article.append(posterBtn, body);

    return article;
  }

  function renderCatalog() {
    if (!catalogRoot) return;
    catalogRoot.textContent = '';

    const allMovies = getAllMovies();
    const queryNorm = normalizeText(searchQuery.trim());

    const visibleCollections = activeCollection === 'todas'
      ? COLLECTIONS
      : COLLECTIONS.filter((c) => c.id === activeCollection);

    let totalRendered = 0;

    visibleCollections.forEach((col) => {
      const colMovies = allMovies.filter((movie) => {
        if (movie.collection !== col.id) return false;
        if (!queryNorm) return true;
        const haystack = normalizeText(
          `${movie.title} ${movie.director || ''} ${movie.synopsis || ''} ${col.name} ${movie.year || ''}`
        );
        return haystack.includes(queryNorm);
      });

      if (colMovies.length === 0) return;

      totalRendered += colMovies.length;

      const section = document.createElement('section');
      section.className = 'collection-section';
      section.id = col.id;
      section.setAttribute('aria-labelledby', `heading-${col.id}`);

      const header = document.createElement('div');
      header.className = 'collection-header';

      const headingGroup = document.createElement('div');
      headingGroup.className = 'collection-heading-group';

      const kicker = document.createElement('span');
      kicker.className = 'collection-kicker';
      kicker.textContent = col.kicker;

      const heading = document.createElement('h2');
      heading.className = 'collection-title';
      heading.id = `heading-${col.id}`;
      heading.textContent = col.name;

      const subtitle = document.createElement('p');
      subtitle.className = 'collection-subtitle';
      subtitle.textContent = col.subtitle;

      headingGroup.append(kicker, heading, subtitle);

      const countLabel = document.createElement('span');
      countLabel.className = 'collection-count-label';
      countLabel.textContent = colMovies.length === 1 ? '1 título' : `${colMovies.length} títulos`;

      header.append(headingGroup, countLabel);

      const grid = document.createElement('div');
      grid.className = 'movies-grid';
      colMovies.forEach((movie) => {
        grid.appendChild(createMovieCard(movie));
      });

      section.append(header, grid);
      catalogRoot.appendChild(section);
    });

    if (totalRendered === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';

      const emptyTitle = document.createElement('h2');
      emptyTitle.className = 'empty-state-title';
      emptyTitle.textContent = 'No encontramos películas con esa búsqueda';

      const emptyText = document.createElement('p');
      emptyText.className = 'empty-state-text';
      emptyText.textContent = 'Probá con otro término, limpiá los filtros o agregá una nueva película al catálogo de 503 Cinematic Studio.';

      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'btn btn-gold';
      resetBtn.textContent = 'Ver todo el catálogo';
      resetBtn.addEventListener('click', () => {
        searchQuery = '';
        if (searchInput) searchInput.value = '';
        if (searchClearBtn) searchClearBtn.hidden = true;
        setActiveCollection('todas');
      });

      empty.append(emptyTitle, emptyText, resetBtn);
      catalogRoot.appendChild(empty);
    }

    updateTabCounts();
  }

  // Genera un póster dorado oficial del estudio en Canvas si el usuario no sube portada
  function generateStudioPosterDataUrl(title, collectionName, year) {
    const canvas = document.createElement('canvas');
    canvas.width = 480;
    canvas.height = 720;
    const ctx = canvas.getContext('2d');

    // Fondo obsidiana con resplandor dorado sutil
    const bgGrad = ctx.createRadialGradient(240, 210, 20, 240, 320, 440);
    bgGrad.addColorStop(0, '#2a2210');
    bgGrad.addColorStop(0.55, '#0c0b09');
    bgGrad.addColorStop(1, '#030304');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 480, 720);

    // Marco dorado elegante
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.52)';
    ctx.lineWidth = 2;
    ctx.strokeRect(26, 26, 428, 668);

    ctx.strokeStyle = 'rgba(212, 175, 55, 0.2)';
    ctx.lineWidth = 1;
    ctx.strokeRect(36, 36, 408, 648);

    // Encabezado del estudio
    ctx.fillStyle = '#d4af37';
    ctx.font = '600 15px Cinzel, Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('503 CINEMATIC STUDIO', 240, 88);

    // Emblema circular minimalista
    ctx.beginPath();
    ctx.arc(240, 245, 74, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(242, 213, 126, 0.65)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(240, 245, 62, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = '#f2d57e';
    ctx.font = '700 44px Cinzel, Georgia, serif';
    ctx.fillText('503', 240, 260);

    // Colección
    ctx.fillStyle = '#d4af37';
    ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText((collectionName || 'Estreno').toUpperCase(), 240, 405);

    // Título con salto de línea automático
    ctx.fillStyle = '#f5f1e8';
    ctx.font = '700 32px Cinzel, Georgia, serif';
    const words = (title || 'Nueva Película').trim().split(/\s+/);
    const lines = [];
    let currentLine = '';
    words.forEach((word) => {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(testLine).width > 360 && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    });
    if (currentLine) lines.push(currentLine);

    const startY = 468;
    lines.slice(0, 3).forEach((line, idx) => {
      ctx.fillText(line, 240, startY + idx * 42);
    });

    // Año y eslogan al pie
    ctx.fillStyle = 'rgba(182, 175, 162, 0.85)';
    ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(String(year || 2026), 240, 626);

    ctx.fillStyle = 'rgba(212, 175, 55, 0.65)';
    ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('GRANDES HISTORIAS, UN UNIVERSO SIN LÍMITES', 240, 658);

    return canvas.toDataURL('image/jpeg', 0.86);
  }

  // Redimensiona y comprime portadas subidas localmente para almacenamiento seguro en localStorage
  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('No pudimos leer el archivo seleccionado.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('El archivo seleccionado no es una imagen válida.'));
        img.onload = () => {
          const targetW = 420;
          const targetH = 630;
          const canvas = document.createElement('canvas');
          canvas.width = targetW;
          canvas.height = targetH;
          const ctx = canvas.getContext('2d');

          // Recorte centrado estilo object-fit: cover
          const imgRatio = img.width / img.height;
          const targetRatio = targetW / targetH;
          let sx = 0;
          let sy = 0;
          let sw = img.width;
          let sh = img.height;

          if (imgRatio > targetRatio) {
            sw = img.height * targetRatio;
            sx = (img.width - sw) / 2;
          } else {
            sh = img.width / targetRatio;
            sy = (img.height - sh) / 2;
          }

          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });
  }

  function updateFormPreview() {
    if (previewTitle) {
      previewTitle.textContent = titleInput.value.trim() || 'Tu próxima historia';
    }
    if (previewCollection) {
      previewCollection.textContent = getCollectionName(collectionSelect.value);
    }
    if (previewImg) {
      const urlVal = posterUrlInput.value.trim();
      if (uploadedPosterDataUrl) {
        previewImg.src = uploadedPosterDataUrl;
      } else if (isValidHttpUrl(urlVal)) {
        previewImg.src = urlVal;
      } else {
        previewImg.src = 'assets/img/logo-503.jpg';
      }
    }
  }

  function showFormError(message) {
    if (!addMovieError) return;
    addMovieError.textContent = message;
    addMovieError.hidden = !message;
  }

  function openAddModal() {
    if (!addModal) return;
    lastFocusedElement = document.activeElement;
    addMovieForm.reset();
    watchUrlInput.value = DAILYMOTION_CHANNEL_URL;
    yearInput.value = String(new Date().getFullYear());
    durationInput.value = '1 h 45 min';
    if (activeCollection !== 'todas') {
      collectionSelect.value = activeCollection;
    }
    uploadedPosterDataUrl = '';
    if (fileUploadLabel) fileUploadLabel.textContent = 'Subir imagen';
    showFormError('');
    updateFormPreview();

    addModal.hidden = false;
    document.body.classList.add('modal-open');
    titleInput.focus();
  }

  function closeAddModal() {
    if (!addModal || addModal.hidden) return;
    addModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  function openDetailModal(movie) {
    if (!detailModal) return;
    lastFocusedElement = document.activeElement;
    activeDetailMovieId = movie.id;

    detailPosterImg.src = movie.poster || 'assets/img/logo-503.jpg';
    detailPosterImg.alt = `Portada de ${movie.title}`;
    detailCollection.textContent = getCollectionName(movie.collection);
    detailTitle.textContent = movie.title;
    detailMeta.textContent = `${movie.year || 2026} · ${movie.duration || '1 h 45 min'} · ${movie.format || 'HD'}`;
    detailSynopsis.textContent = movie.synopsis || 'Una historia original disponible en 503 Cinematic Studio.';
    detailDirector.textContent = `Dirección: ${movie.director || '503 Cinematic Studio'}`;
    detailWatchLink.href = isValidHttpUrl(movie.watchUrl) ? movie.watchUrl : DAILYMOTION_CHANNEL_URL;
    detailDeleteBtn.hidden = !movie.isCustom;

    detailModal.hidden = false;
    document.body.classList.add('modal-open');
    closeDetailModalBtn.focus();
  }

  function closeDetailModal() {
    if (!detailModal || detailModal.hidden) return;
    detailModal.hidden = true;
    activeDetailMovieId = null;
    document.body.classList.remove('modal-open');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  // Eventos de pestañas y navegación superior
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveCollection(btn.dataset.filter || 'todas');
    });
  });

  headerJumpLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const targetId = link.dataset.jump;
      if (!targetId) return;
      if (activeCollection !== 'todas' && activeCollection !== targetId) {
        setActiveCollection('todas');
      }
      const sectionEl = document.getElementById(targetId);
      if (sectionEl) {
        sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Búsqueda en vivo
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      if (searchClearBtn) {
        searchClearBtn.hidden = searchQuery.length === 0;
      }
      renderCatalog();
    });
  }

  if (searchClearBtn) {
    searchClearBtn.addEventListener('click', () => {
      searchQuery = '';
      searchInput.value = '';
      searchClearBtn.hidden = true;
      renderCatalog();
      searchInput.focus();
    });
  }

  // Eventos del modal + Agregar película
  openAddButtons.forEach((btn) => btn.addEventListener('click', openAddModal));
  closeAddModalBtn.addEventListener('click', closeAddModal);
  cancelAddModalBtn.addEventListener('click', closeAddModal);

  addModal.addEventListener('click', (event) => {
    if (event.target === addModal) closeAddModal();
  });

  titleInput.addEventListener('input', updateFormPreview);
  collectionSelect.addEventListener('change', updateFormPreview);
  posterUrlInput.addEventListener('input', () => {
    if (posterUrlInput.value.trim()) {
      uploadedPosterDataUrl = '';
      if (fileUploadLabel) fileUploadLabel.textContent = 'Subir imagen';
    }
    updateFormPreview();
  });

  posterFileInput.addEventListener('change', async () => {
    const file = posterFileInput.files && posterFileInput.files[0];
    if (!file) return;
    showFormError('');
    try {
      uploadedPosterDataUrl = await compressImageFile(file);
      posterUrlInput.value = '';
      if (fileUploadLabel) {
        const shortName = file.name.length > 18 ? `${file.name.slice(0, 15)}…` : file.name;
        fileUploadLabel.textContent = shortName;
      }
      updateFormPreview();
    } catch (err) {
      showFormError(err instanceof Error ? err.message : 'No pudimos procesar la imagen.');
    }
  });

  addMovieForm.addEventListener('submit', (event) => {
    event.preventDefault();
    showFormError('');

    const title = titleInput.value.trim();
    const collection = collectionSelect.value;
    const yearVal = Number.parseInt(yearInput.value, 10);
    const year = Number.isFinite(yearVal) && yearVal >= 1920 && yearVal <= 2035 ? yearVal : new Date().getFullYear();
    const duration = durationInput.value.trim() || '1 h 45 min';
    const director = directorInput.value.trim() || '503 Cinematic Studio';
    const synopsis = synopsisInput.value.trim() || 'Película agregada al catálogo oficial de 503 Cinematic Studio.';
    const rawWatchUrl = watchUrlInput.value.trim() || DAILYMOTION_CHANNEL_URL;
    const rawPosterUrl = posterUrlInput.value.trim();

    if (!title) {
      showFormError('Ingresá el título de la película para continuar.');
      titleInput.focus();
      return;
    }

    if (!isValidHttpUrl(rawWatchUrl)) {
      showFormError('El enlace «Ver ahora» debe comenzar con https:// o http://.');
      watchUrlInput.focus();
      return;
    }

    if (rawPosterUrl && !isValidHttpUrl(rawPosterUrl)) {
      showFormError('La URL de la portada debe comenzar con https:// o http://.');
      posterUrlInput.focus();
      return;
    }

    const poster = uploadedPosterDataUrl
      || rawPosterUrl
      || generateStudioPosterDataUrl(title, getCollectionName(collection), year);

    const newMovie = {
      id: `custom-${Date.now()}`,
      title,
      collection,
      year,
      duration,
      format: '4K',
      director,
      poster,
      synopsis,
      watchUrl: rawWatchUrl,
      isCustom: true
    };

    const updatedCustom = [newMovie, ...customMovies];
    if (!saveCustomMovies(updatedCustom)) {
      showFormError('El navegador se quedó sin espacio local para guardar esta portada. Probá con una imagen más liviana o una URL.');
      return;
    }

    customMovies = updatedCustom;
    closeAddModal();

    if (activeCollection !== 'todas' && activeCollection !== collection) {
      setActiveCollection(collection);
    } else {
      renderCatalog();
    }

    showToast(`«${title}» fue agregada a ${getCollectionName(collection)}.`);

    const addedSection = document.getElementById(collection);
    if (addedSection) {
      addedSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  // Eventos del modal Detalles
  closeDetailModalBtn.addEventListener('click', closeDetailModal);
  detailModal.addEventListener('click', (event) => {
    if (event.target === detailModal) closeDetailModal();
  });

  detailDeleteBtn.addEventListener('click', () => {
    if (!activeDetailMovieId) return;
    const movieToRemove = customMovies.find((m) => m.id === activeDetailMovieId);
    if (!movieToRemove) return;

    customMovies = customMovies.filter((m) => m.id !== activeDetailMovieId);
    saveCustomMovies(customMovies);
    closeDetailModal();
    renderCatalog();
    showToast(`Se eliminó «${movieToRemove.title}» del catálogo.`);
  });

  // Cierre con tecla Escape
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (!addModal.hidden) closeAddModal();
    if (!detailModal.hidden) closeDetailModal();
  });

  // Renderizado inicial
  renderCatalog();
})();
