/* =========================================================
   KseroPro — logika aplikacji
   Dynamiczna lista + CRUD (Create / Read / Delete)
   Manipulacja DOM przez createElement
   ========================================================= */

(function () {
  "use strict";

  // --- Zbiór danych (tablica obiektów) ---
  const printers = [
    { id: 1, name: "Canon iR 2625i", brand: "Canon", speed: 25, price: 4999, available: "2026-06-01", condition: "Nowy" },
    { id: 2, name: "Ricoh IM C3000", brand: "Ricoh", speed: 30, price: 8499, available: "2026-05-15", condition: "Poleasingowy" },
    { id: 3, name: "Xerox VersaLink C405", brand: "Xerox", speed: 35, price: 3599, available: "2026-06-10", condition: "Nowy" },
    { id: 4, name: "Konica Minolta bizhub C300i", brand: "Konica Minolta", speed: 30, price: 10999, available: "2026-04-20", condition: "Nowy" },
    { id: 5, name: "Kyocera TASKalfa 2554ci", brand: "Kyocera", speed: 25, price: 7250, available: "2026-05-30", condition: "Używany" },
    { id: 6, name: "HP Color LaserJet E78625", brand: "HP", speed: 25, price: 6890, available: "2026-06-05", condition: "Poleasingowy" }
  ];

  let nextId = printers.length + 1;

  // --- Referencje DOM ---
  const grid = document.getElementById("catalog-grid");
  const emptyState = document.getElementById("empty-state");
  const countEl = document.getElementById("catalog-count");
  const filterInput = document.getElementById("filter-input");
  const sortSelect = document.getElementById("sort-select");

  const addForm = document.getElementById("add-form");
  const formError = document.getElementById("form-error");

  const serviceForm = document.getElementById("service-form");
  const serviceFeedback = document.getElementById("service-feedback");

  // --- Formatowanie ceny ---
  const priceFormatter = new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
    minimumFractionDigits: 0
  });

  function formatDate(iso) {
    if (!iso) return "—";
    const d = new Date(iso);
    if (isNaN(d)) return iso;
    return d.toLocaleDateString("pl-PL");
  }

  // --- READ: render listy ---
  function getVisiblePrinters() {
    const query = filterInput.value.trim().toLowerCase();
    let list = printers.filter(function (p) {
      return (
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query)
      );
    });

    switch (sortSelect.value) {
      case "price-asc":
        list = list.slice().sort(function (a, b) { return a.price - b.price; });
        break;
      case "price-desc":
        list = list.slice().sort(function (a, b) { return b.price - a.price; });
        break;
      case "name-asc":
        list = list.slice().sort(function (a, b) { return a.name.localeCompare(b.name, "pl"); });
        break;
      default:
        break;
    }
    return list;
  }

  function createCard(printer) {
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.id = String(printer.id);

    const thumb = document.createElement("div");
    thumb.className = "product-thumb";
    thumb.setAttribute("role", "img");
    thumb.setAttribute("aria-label", "Kserokopiarka " + printer.name);
    thumb.textContent = "🖨️";

    const body = document.createElement("div");
    body.className = "product-body";

    const brand = document.createElement("span");
    brand.className = "product-brand";
    brand.textContent = printer.brand;

    const name = document.createElement("h3");
    name.className = "product-name";
    name.textContent = printer.name;

    const meta = document.createElement("div");
    meta.className = "product-meta";

    const speedTag = document.createElement("span");
    speedTag.className = "tag";
    speedTag.textContent = printer.speed + " str./min";

    const condTag = document.createElement("span");
    condTag.className = "tag";
    condTag.textContent = printer.condition;

    const dateTag = document.createElement("span");
    dateTag.className = "tag";
    dateTag.textContent = "Od " + formatDate(printer.available);

    meta.appendChild(speedTag);
    meta.appendChild(condTag);
    meta.appendChild(dateTag);

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = priceFormatter.format(printer.price);
    const net = document.createElement("span");
    net.textContent = " netto";
    price.appendChild(net);

    body.appendChild(brand);
    body.appendChild(name);
    body.appendChild(meta);
    body.appendChild(price);

    const actions = document.createElement("div");
    actions.className = "product-actions";

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-delete";
    delBtn.textContent = "Usuń z katalogu";
    delBtn.setAttribute("aria-label", "Usuń " + printer.name + " z katalogu");
    delBtn.addEventListener("click", function () {
      deletePrinter(printer.id);
    });

    actions.appendChild(delBtn);

    card.appendChild(thumb);
    card.appendChild(body);
    card.appendChild(actions);
    return card;
  }

  function render() {
    const list = getVisiblePrinters();
    grid.innerHTML = "";

    if (list.length === 0) {
      emptyState.hidden = false;
    } else {
      emptyState.hidden = true;
      const fragment = document.createDocumentFragment();
      list.forEach(function (printer) {
        fragment.appendChild(createCard(printer));
      });
      grid.appendChild(fragment);
    }

    const total = printers.length;
    const shown = list.length;
    countEl.textContent =
      shown === total
        ? "Liczba urządzeń: " + total
        : "Wyświetlono " + shown + " z " + total + " urządzeń";
  }

  // --- DELETE ---
  function deletePrinter(id) {
    const index = printers.findIndex(function (p) { return p.id === id; });
    if (index === -1) return;
    const removed = printers[index];
    const ok = window.confirm('Usunąć "' + removed.name + '" z katalogu?');
    if (!ok) return;
    printers.splice(index, 1);
    render();
  }

  // --- CREATE ---
  function showFormError(msg) {
    formError.textContent = msg;
    formError.hidden = false;
  }
  function clearFormError() {
    formError.textContent = "";
    formError.hidden = true;
  }

  addForm.addEventListener("submit", function (e) {
    e.preventDefault();
    clearFormError();

    const name = document.getElementById("model-name").value.trim();
    const brand = document.getElementById("model-brand").value.trim();
    const speed = parseInt(document.getElementById("model-speed").value, 10);
    const price = parseFloat(document.getElementById("model-price").value);
    const available = document.getElementById("model-available").value;
    const condition = document.getElementById("model-condition").value;

    if (!name || !brand) {
      showFormError("Podaj nazwę modelu oraz markę.");
      return;
    }
    if (isNaN(speed) || speed <= 0) {
      showFormError("Prędkość druku musi być liczbą większą od zera.");
      return;
    }
    if (isNaN(price) || price < 0) {
      showFormError("Podaj poprawną cenę urządzenia.");
      return;
    }
    if (!available) {
      showFormError("Wybierz datę dostępności.");
      return;
    }

    printers.push({
      id: nextId++,
      name: name,
      brand: brand,
      speed: speed,
      price: price,
      available: available,
      condition: condition
    });

    addForm.reset();
    // Po dodaniu pokaż pełną listę, aby nowy element był widoczny.
    filterInput.value = "";
    render();
  });

  // --- Filtrowanie i sortowanie ---
  filterInput.addEventListener("input", render);
  sortSelect.addEventListener("change", render);

  // --- Formularz serwisowy (walidacja + komunikat) ---
  serviceForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!serviceForm.checkValidity()) {
      serviceForm.reportValidity();
      return;
    }
    const name = document.getElementById("client-name").value.trim();
    serviceFeedback.hidden = false;
    serviceFeedback.textContent =
      "Dziękujemy, " + name + "! Twoje zgłoszenie zostało przyjęte. Skontaktujemy się w ciągu 24 godzin.";
    serviceForm.reset();
  });

  // --- Stopka: rok ---
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // --- Start ---
  render();
})();
