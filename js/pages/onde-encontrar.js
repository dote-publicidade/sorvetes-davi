/* Onde Encontrar — Mapa interativo Leaflet + busca, estado, cidade, geolocalização e lista sincronizada */
import { initLayout } from "../components/layout.js";
import { PONTOS_DATA_URL } from "../data/infos.js";
import { esc } from "../utils/dom.js";

const DATA_URL = PONTOS_DATA_URL;
const DEFAULT_CENTER = [-20.556, -47.392];
const DEFAULT_ZOOM = 11;

const STATE_NAMES = {
  SP: "São Paulo (SP)",
  MG: "Minas Gerais (MG)"
};

function normalize(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function haversineKm(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatDistance(km) {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1).replace(".", ",")} km`;
}

function directionsUrl(ponto) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${ponto.latitude},${ponto.longitude}`)}`;
}

function createPinIcon(ponto, isActive = false) {
  const classes = ["dv-pin"];
  if (ponto.oficial) classes.push("dv-pin--oficial");
  if (isActive) classes.push("dv-pin--active");

  return window.L.divIcon({
    className: "",
    html: `<div class="${classes.join(" ")}"></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -32]
  });
}

function buildPopupHtml(ponto) {
  const cepPart = ponto.cep ? ` · CEP ${esc(ponto.cep)}` : "";
  return `
    <div>
      <p class="dv-popup__title">${esc(ponto.nome)}</p>
      <p class="dv-popup__city">${esc(ponto.cidade)} - ${esc(ponto.estado)}</p>
      <p class="dv-popup__addr">${esc(ponto.endereco)}${cepPart}</p>
      <a class="dv-popup__link" href="${directionsUrl(ponto)}" target="_blank" rel="noopener noreferrer">
        Como chegar
      </a>
    </div>
  `;
}

async function initStoreLocator() {
  const searchEl = document.getElementById("oe-search");
  const stateEl = document.getElementById("oe-state");
  const cityEl = document.getElementById("oe-city");
  const geoBtn = document.getElementById("oe-geo-btn");
  const geoStatusEl = document.getElementById("oe-geo-status");
  const geoStatusTextEl = document.getElementById("oe-geo-status-text");
  const geoClearBtn = document.getElementById("oe-geo-clear");
  const countEl = document.getElementById("oe-count");
  const listEl = document.getElementById("oe-list");
  const emptyEl = document.getElementById("oe-empty");
  const resetBtn = document.getElementById("oe-reset-btn");
  const mapEl = document.getElementById("oe-map");

  let allPoints = [];
  let filteredPoints = [];
  let selectedId = null;
  let userLocation = null;

  // 1. Inicializa o mapa Leaflet
  let map = null;
  let markersLayer = null;
  let userMarker = null;
  const markersById = new Map();

  if (window.L && mapEl) {
    map = window.L.map(mapEl, {
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
      scrollWheelZoom: true
    });

    window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>'
    }).addTo(map);

    markersLayer = window.L.layerGroup().addTo(map);
  }

  // 2. Carrega pontos de venda do arquivo JSON
  try {
    const res = await fetch(DATA_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    allPoints = await res.json();
  } catch (err) {
    console.error("Erro ao carregar pontos de venda:", err);
    if (countEl) countEl.textContent = "Não foi possível carregar os pontos de venda.";
    return;
  }

  // 3. Popula selects dinâmicos de Estado e Cidade
  function populateStates() {
    const states = Array.from(new Set(allPoints.map((p) => p.estado))).sort((a, b) =>
      a.localeCompare(b, "pt-BR")
    );
    stateEl.innerHTML =
      `<option value="todos">Todos os estados</option>` +
      states.map((uf) => `<option value="${esc(uf)}">${esc(STATE_NAMES[uf] || uf)}</option>`).join("");
  }

  function populateCities(selectedState) {
    const prevCity = cityEl.value;
    const subset =
      selectedState === "todos" ? allPoints : allPoints.filter((p) => p.estado === selectedState);

    const cityPairs = new Map();
    subset.forEach((p) => {
      const key = `${p.cidade}|${p.estado}`;
      if (!cityPairs.has(key)) cityPairs.set(key, { cidade: p.cidade, estado: p.estado });
    });

    const sortedCities = Array.from(cityPairs.values()).sort((a, b) =>
      a.cidade.localeCompare(b.cidade, "pt-BR")
    );

    cityEl.innerHTML =
      `<option value="todas">Todas as cidades</option>` +
      sortedCities
        .map((c) => {
          const val = `${c.cidade}|${c.estado}`;
          const label = selectedState === "todos" ? `${c.cidade} - ${c.estado}` : c.cidade;
          return `<option value="${esc(val)}">${esc(label)}</option>`;
        })
        .join("");

    const stillExists = sortedCities.some((c) => `${c.cidade}|${c.estado}` === prevCity);
    cityEl.value = stillExists ? prevCity : "todas";
  }

  function showGeoStatus(message, showClear = false) {
    geoStatusTextEl.textContent = message;
    geoClearBtn.hidden = !showClear;
    geoStatusEl.hidden = false;
  }

  function hideGeoStatus() {
    geoStatusEl.hidden = true;
    geoStatusTextEl.textContent = "";
    geoClearBtn.hidden = true;
  }

  // 4. Sincronização de seleção entre Mapa Leaflet e Lista
  function selectPoint(id, { panMap = true, scrollList = false } = {}) {
    const ponto = filteredPoints.find((p) => p.id === id);
    if (!ponto) return;

    const prevId = selectedId;
    selectedId = id;

    // Atualiza ícones no Leaflet
    if (prevId !== null && markersById.has(prevId)) {
      const prevPoint = allPoints.find((p) => p.id === prevId);
      if (prevPoint) markersById.get(prevId).setIcon(createPinIcon(prevPoint, false));
    }

    const marker = markersById.get(id);
    if (marker && map) {
      marker.setIcon(createPinIcon(ponto, true));
      marker.setZIndexOffset(1000);
      if (panMap) {
        map.flyTo([ponto.latitude, ponto.longitude], Math.max(map.getZoom(), 14), {
          duration: 0.6
        });
      }
      marker.openPopup();
    }

    // Atualiza estado visual (.is-selected) nos cards da lista
    listEl.querySelectorAll(".oe-item").forEach((el) => {
      const isCurrent = Number(el.dataset.pointId) === id;
      el.classList.toggle("is-selected", isCurrent);
      el.setAttribute("aria-current", isCurrent ? "true" : "false");
      if (isCurrent && scrollList) {
        el.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }

  // 5. Renderiza marcadores no Leaflet e cards na lista
  function renderResults({ fitMap = true } = {}) {
    const query = normalize(searchEl.value.trim());
    const queryDigits = query.replace(/\D/g, "");
    const selectedState = stateEl.value;
    const selectedCity = cityEl.value;

    filteredPoints = allPoints
      .filter((p) => {
        if (selectedState !== "todos" && p.estado !== selectedState) return false;
        if (selectedCity !== "todas" && `${p.cidade}|${p.estado}` !== selectedCity) return false;
        if (query) {
          const haystack = normalize(`${p.nome} ${p.cidade} ${p.estado} ${p.endereco} ${p.cep}`);
          const cepDigits = String(p.cep || "").replace(/\D/g, "");
          const matchesText = haystack.includes(query);
          const matchesCep = queryDigits.length >= 3 && cepDigits.includes(queryDigits);
          if (!matchesText && !matchesCep) return false;
        }
        return true;
      })
      .map((p) => ({
        ...p,
        distanciaKm: userLocation
          ? haversineKm(userLocation.lat, userLocation.lng, p.latitude, p.longitude)
          : null
      }));

    if (userLocation) {
      filteredPoints.sort((a, b) => a.distanciaKm - b.distanciaKm);
    }

    // Atualiza contador
    const totalPoints = filteredPoints.length;
    const totalCities = new Set(filteredPoints.map((p) => `${p.cidade}|${p.estado}`)).size;

    if (!totalPoints) {
      countEl.textContent = "Nenhum ponto de venda encontrado";
      listEl.innerHTML = "";
      listEl.hidden = true;
      emptyEl.hidden = false;
      if (markersLayer) markersLayer.clearLayers();
      markersById.clear();
      selectedId = null;
      return;
    }

    const ptWord = totalPoints === 1 ? "ponto de venda encontrado" : "pontos de venda encontrados";
    const cityWord = totalCities === 1 ? "cidade" : "cidades";
    countEl.innerHTML = `<strong>${totalPoints}</strong> ${ptWord} em <strong>${totalCities}</strong> ${cityWord}`;

    listEl.hidden = false;
    emptyEl.hidden = true;

    // Garante que exista um item selecionado válido
    if (!filteredPoints.some((p) => p.id === selectedId)) {
      selectedId = filteredPoints[0].id;
    }

    // Renderiza lista HTML
    listEl.innerHTML = filteredPoints
      .map((p) => {
        const isSelected = p.id === selectedId;
        const cepText = p.cep ? ` · CEP ${esc(p.cep)}` : "";
        const oficialTag = p.oficial
          ? `<span class="dv-selo-10l">Loja oficial</span>`
          : "";
        const distTag =
          p.distanciaKm !== null
            ? `<span class="oe-item__dist">${esc(formatDistance(p.distanciaKm))}</span>`
            : "";

        return `
          <article
            class="oe-item${isSelected ? " is-selected" : ""}"
            role="listitem"
            tabindex="0"
            data-point-id="${p.id}"
            aria-current="${isSelected ? "true" : "false"}"
          >
            <div class="oe-item__top">
              <strong class="oe-item__name">${esc(p.nome)}</strong>
              ${oficialTag || distTag ? `<div class="oe-item__tags">${oficialTag}${distTag}</div>` : ""}
            </div>
            <p class="oe-item__city">${esc(p.cidade)} - ${esc(p.estado)}</p>
            <p class="oe-item__addr">${esc(p.endereco)}${cepText}</p>
            <a
              class="dv-btn dv-btn--morango dv-btn--sm oe-item__cta"
              href="${directionsUrl(p)}"
              target="_blank"
              rel="noopener noreferrer"
              data-route-link
            >
              <i class="ph ph-map-pin-area" aria-hidden="true"></i>
              <span>Como chegar</span>
            </a>
          </article>
        `;
      })
      .join("");

    // Renderiza marcadores Leaflet
    if (map && markersLayer) {
      markersLayer.clearLayers();
      markersById.clear();

      const coords = [];
      filteredPoints.forEach((p) => {
        const isCurrent = p.id === selectedId;
        const marker = window.L.marker([p.latitude, p.longitude], {
          icon: createPinIcon(p, isCurrent),
          zIndexOffset: isCurrent ? 1000 : p.oficial ? 500 : 0
        })
          .bindPopup(buildPopupHtml(p), { maxWidth: 280 })
          .addTo(markersLayer);

        marker.on("click", () => {
          selectPoint(p.id, { panMap: false, scrollList: true });
        });

        markersById.set(p.id, marker);
        coords.push([p.latitude, p.longitude]);
      });

      if (fitMap && coords.length) {
        if (userLocation) {
          const nearestCoords = [
            [userLocation.lat, userLocation.lng],
            ...filteredPoints.slice(0, 3).map((p) => [p.latitude, p.longitude])
          ];
          map.fitBounds(window.L.latLngBounds(nearestCoords), { padding: [44, 44], maxZoom: 14 });
        } else if (coords.length === 1) {
          map.setView(coords[0], 15);
          markersById.get(filteredPoints[0].id)?.openPopup();
        } else {
          map.fitBounds(window.L.latLngBounds(coords), { padding: [36, 36], maxZoom: 14 });
        }
      }
    }
  }

  // 6. Eventos de interação
  listEl.addEventListener("click", (e) => {
    if (e.target.closest("[data-route-link]")) return;
    const item = e.target.closest("[data-point-id]");
    if (!item) return;
    selectPoint(Number(item.dataset.pointId), { panMap: true, scrollList: false });
  });

  listEl.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    if (e.target.closest("[data-route-link]")) return;
    const item = e.target.closest("[data-point-id]");
    if (!item) return;
    e.preventDefault();
    selectPoint(Number(item.dataset.pointId), { panMap: true, scrollList: false });
  });

  searchEl.addEventListener("input", () => {
    renderResults({ fitMap: true });
  });

  stateEl.addEventListener("change", () => {
    populateCities(stateEl.value);
    renderResults({ fitMap: true });
  });

  cityEl.addEventListener("change", () => {
    renderResults({ fitMap: true });
  });

  resetBtn?.addEventListener("click", () => {
    searchEl.value = "";
    stateEl.value = "todos";
    populateCities("todos");
    cityEl.value = "todas";
    renderResults({ fitMap: true });
  });

  // Botão "Perto de mim" (Geolocalização)
  geoBtn?.addEventListener("click", () => {
    if (!navigator.geolocation) {
      showGeoStatus("Seu navegador não suporta geolocalização. Use os filtros de Estado e Cidade.", false);
      return;
    }

    geoBtn.classList.add("is-loading");
    geoBtn.disabled = true;
    showGeoStatus("Buscando sua localização...", false);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        geoBtn.classList.remove("is-loading");
        geoBtn.disabled = false;

        userLocation = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        };

        if (map && window.L) {
          if (userMarker) userMarker.remove();
          userMarker = window.L.marker([userLocation.lat, userLocation.lng], {
            icon: window.L.divIcon({
              className: "",
              html: `<div class="dv-pin--user" title="Você está aqui"></div>`,
              iconSize: [18, 18],
              iconAnchor: [9, 9]
            }),
            zIndexOffset: 2000
          })
            .bindPopup("<strong>Você está aqui</strong>")
            .addTo(map);
        }

        // Limpa filtros restritivos para exibir os mais próximos
        stateEl.value = "todos";
        populateCities("todos");
        cityEl.value = "todas";
        searchEl.value = "";
        selectedId = null;

        showGeoStatus("Mostrando os pontos de venda mais próximos da sua localização.", true);
        renderResults({ fitMap: true });
      },
      (err) => {
        geoBtn.classList.remove("is-loading");
        geoBtn.disabled = false;
        const msg =
          err.code === err.PERMISSION_DENIED
            ? "Permissão de localização negada. Você pode buscar por nome, bairro, CEP ou cidade."
            : "Não foi possível obter sua localização agora. Tente selecionar seu estado e cidade.";
        showGeoStatus(msg, false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  });

  geoClearBtn?.addEventListener("click", () => {
    userLocation = null;
    if (userMarker) {
      userMarker.remove();
      userMarker = null;
    }
    hideGeoStatus();
    renderResults({ fitMap: true });
  });

  // Inicialização
  populateStates();
  populateCities("todos");
  renderResults({ fitMap: true });
}

initLayout("onde-encontrar");
initStoreLocator();
