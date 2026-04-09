const API_BASE_URL = "http://127.0.0.1:5001";

async function createDestination(data) {
  const response = await fetch(`${API_BASE_URL}/destinations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const responseData = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(responseData?.error || "Failed to create destination");
  }

  return responseData;
};

async function fetchDestinations(page = 1, perPage = 4) {
    const response = await fetch(`${API_BASE_URL}/destinations?page=${page}&per_page=${perPage}`);

    const responseData = await response.json().catch(()=>null);

    if (!response.ok) {
        throw new Error(responseData?.error || "Failed to fetch destinations");
        
    }

    return responseData;
};

async function getDestinationById(id) {
    const response = await fetch(`${API_BASE_URL}/destinations/${id}`);

    const responseData = await response.json().catch(() => null);

    if (!response.ok) {
        throw new Error(responseData?.error || "Failed to fetch destination");
        
    }

    return responseData;
};

async function updateDestination(id, data) {
    const response = await fetch(`${API_BASE_URL}/destinations/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    const responseData = await response.json().catch(() => null);

    if (!response.ok) {
        throw new Error(responseData?.error || "Failed to update destination");
        
    }

    return responseData;
};

async function deleteDestination(id) {
    const response = await fetch(`${API_BASE_URL}/destinations/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        let responseData = null;

        try {
            responseData = await response.json();
        } catch (error) {
            responseData = null;
        }

        throw new Error(responseData?.error || "Failed to delete destination");
        
    }

    return true;
};

async function fetchDestinations({
  page = 1,
  perPage = 6,
  status = "",
  category = "",
  search = "",
} = {}) {
  const params = new URLSearchParams({
    page,
    per_page: perPage,
  });

  if (status) params.append("status", status);
  if (category) params.append("category", category);
  if (search) params.append("search", search);

  const response = await fetch(`${API_BASE_URL}/destinations?${params.toString()}`);
  const responseData = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(responseData?.error || "Failed to fetch destinations");
  }

  return responseData;
};

async function toggleFavorite(id, isFavorite) {
  const response = await fetch(`${API_BASE_URL}/destinations/${id}/favorite`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ is_favorite: isFavorite }),
  });

  const responseData = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(responseData?.error || "Failed to update favorite");
  }

  return responseData;
};