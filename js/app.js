// Create a objetct called elements to centralize DOM refs
// This practice prevents to declarate the same selector multiple times
const elements = {
    newDestinationButton: document.getElementById("new-destination-button"),
    destinationModal: document.getElementById("destination-modal"),
    closeModalButton: document.getElementById("close-modal-button"),
    cancelModalButton: document.getElementById("cancel-modal-button"),
    destinationForm: document.getElementById("destination-form"),
    modalTitle: document.getElementById("modal-title"),
    destinationIdInput: document.getElementById("destination-id"),
    searchInput: document.getElementById("search-input"),
    statusFilter: document.getElementById("status-filter"),
    categoryFilter: document.getElementById("category-filter"),
    perPageSelect: document.getElementById("per-page-select"),
}

function fillForm(destination) {
    document.getElementById("destination-id").value = destination.id || "";
    document.getElementById("name").value = destination.name || "";
    document.getElementById("country").value = destination.country || "";
    document.getElementById("city").value = destination.city || "";
    document.getElementById("category").value = destination.category || "";
    document.getElementById("planned_date").value = destination.planned_date || "";
    document.getElementById("estimated_budget").value = destination.estimated_budget || "";
    document.getElementById("status").value = destination.status || "";
    document.getElementById("notes").value = destination.notes || "";
    document.getElementById("is_favorite").checked = Boolean(destination.is_favorite);
}

function setFormReadOnly(isReadOnly = true) {
  const fields = elements.destinationForm.querySelectorAll("input, select, textarea");

  fields.forEach((field) => {
    field.disabled = isReadOnly;
  });

  // esconder botão de submit no modo view
  document.getElementById("submit-button").style.display = isReadOnly ? "none" : "inline-block";
}

async function loadDestinations() {
  try {
    const data = await fetchDestinations({
      page: state.currentPage,
      perPage: state.perPage,
      status: state.filters.status,
      category: state.filters.category,
      search: state.filters.search,
    });

    state.destinations = data.items;
    state.totalPages = data.pages;
    state.totalItems = data.total;

    renderDestinationsGrid(state.destinations);
  } catch (error) {
    console.error("Error loading destinations:", error);
  }
}


document.addEventListener("click", async (event) => {
    if (event.target.classList.contains("view-button")) {
        const id = event.target.dataset.id;

        try {
            const destination = await getDestinationById(id);

            fillForm(destination);
            openModal("view");

        } catch (error) {
            console.error("Error loading destination:", error);
        }
    }

    if (event.target.classList.contains("favorite-button")) {
        const id = event.target.dataset.id;
        const isFavorite = event.target.dataset.favorite === "true";

        try {
            await toggleFavorite(id, !isFavorite);
            await loadDestinations();
        } catch (error) {
            console.error("Error updating favorite:", error);
        }
    }

    if (event.target.classList.contains("delete-button")) {
        const id = event.target.dataset.id;
        const confirmDelete = confirm("Delete this destination?");

        if (!confirmDelete) return;

        await deleteDestination(id);

        // two approaches here: or reload entire screen or just remove the target element
        // await loadDestinations();
        event.target.closest(".destination-card").remove();
    }

    if (event.target.classList.contains("edit-button")) {
        const id = event.target.dataset.id;

        try {
            const destination = await getDestinationById(id);

            fillForm(destination);
            openModal("edit");

        } catch (error) {
            console.log("Error loading destination for edit: ", error)
        }
    }
})


function openModal(mode = "create") {
  elements.destinationModal.classList.remove("hidden");

  switch (mode) {
    case "create":
      elements.modalTitle.textContent = "New Destination";
      elements.destinationForm.reset();
      elements.destinationIdInput.value = "";
      setFormReadOnly(false);
      break;

    case "edit":
      elements.modalTitle.textContent = "Edit Destination";
      setFormReadOnly(false);
      break;

    case "view":
      elements.modalTitle.textContent = "Destination Details";
      setFormReadOnly(true);
      break;

    default:
      break;
  }
}

function closeModal() {
  elements.destinationModal.classList.add("hidden");

  // garantir que volta ao modo normal depois
  setFormReadOnly(false);
  document.getElementById("submit-button").style.display = "inline-block";
}

async function handleFormSubmit(event) {
    event.preventDefault();

    const formData = new FormData(elements.destinationForm);
    const payload = Object.fromEntries(formData.entries());

    payload.is_favorite = document.getElementById("is_favorite").checked;

    const destinationId = elements.destinationIdInput.value;

    try {
        if (destinationId) {
            await updateDestination(destinationId, payload);
            console.log("Destination updated successfully")
        } else {
            await createDestination(payload);
            console.log("Destination created successfully");

        }

        closeModal();

        elements.destinationForm.reset();
        elements.destinationIdInput.value = "";
        
        await loadDestinations();
    } catch (error) {
        console.error("Error creating destination:", error);
    }
}

function bindEvents() {
    elements.newDestinationButton.addEventListener("click", () => {
        openModal("create");
    });

    elements.closeModalButton.addEventListener("click", closeModal);
    elements.cancelModalButton.addEventListener("click", closeModal);

    elements.statusFilter.addEventListener("change", async (event) => {
        state.filters.status = event.target.value;
        state.currentPage = 1;
        await loadDestinations();
    });

    elements.categoryFilter.addEventListener("change", async (event) => {
        state.filters.category = event.target.value;
        state.currentPage = 1;
        await loadDestinations();
    });

    elements.searchInput.addEventListener("input", async (event) => {
        state.filters.search = event.target.value.trim();
        state.currentPage = 1;
        await loadDestinations();
    });

    elements.perPageSelect.addEventListener("change", async (event) => {
        state.perPage = Number(event.target.value);
        state.currentPage = 1;
        await loadDestinations();
    });


    elements.destinationForm.addEventListener("submit", handleFormSubmit);
}

function init() {
    bindEvents();
    loadDestinations();
}

init();