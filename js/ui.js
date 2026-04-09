function renderDestinationsGrid(destinations) {
  const grid = document.getElementById("destinations-grid");

  console.log("renderDestinationsGrid called with:", destinations);

  if (!grid) {
    console.error("Grid element not found");
    return;
  }

  grid.innerHTML = "";

  if (!destinations || destinations.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full text-center text-slate-500 py-10">
        Nenhum destino cadastrado ainda.
      </div>
    `;
    return;
  }

  destinations.forEach((destination) => {
    const card = createDestinationCard(destination);
    grid.appendChild(card);
  });
}

function createDestinationCard(destination) {
  const card = document.createElement("article");
  card.className = "destination-card";

  card.innerHTML = `
    <div class="flex items-start justify-between gap-3">
      <div>
        <h3 class="destination-title">${destination.name}</h3>
        <p class="destination-location">${destination.city}, ${destination.country}</p>
      </div>
      <button 
        class="favorite-button ${destination.is_favorite ? "is-active" : ""}" 
        type="button"
        data-id="${destination.id}"
        data-favorite="${destination.is_favorite}"
      >
        ★
      </button>
    </div>

    <div class="flex flex-wrap gap-2 mt-4">
      <span class="badge badge-category">${destination.category}</span>
      <span class="badge badge-status ${destination.status}">${destination.status}</span>
    </div>

    <div class="mt-5 space-y-2 text-sm text-slate-600">
      <p><span class="font-semibold text-slate-800">Planned date:</span> ${destination.planned_date || "Não definido"}</p>
      <p><span class="font-semibold text-slate-800">Budget:</span> ${destination.estimated_budget || "-"}</p>
      <p><span class="font-semibold text-slate-800">Notes:</span> ${destination.notes || "-"}</p>
    </div>

    <div class="mt-6 flex items-center gap-2">
      <button class="btn-card-secondary view-button" type="button" data-id="${destination.id}">Visualizar</button>
      <button class="btn-card-secondary edit-button" type="button" data-id="${destination.id}">Editar</button>
      <button class="btn-card-danger delete-button" type="button" data-id="${destination.id}">Deletar</button>
    </div>
  `;

  return card;
}