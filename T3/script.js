// ============ CONFIG ============
const API_URL = "https://jsonplaceholder.typicode.com/photos?_limit=12";

// ============ DOM ELEMENTS ============
const cardGrid = document.getElementById("card-grid");
const statusBox = document.getElementById("status");
const reloadBtn = document.getElementById("reload-btn");

// ============ HELPERS ============
function showStatus(message, type = "info") {
  statusBox.textContent = message;
  statusBox.className = `status ${type}`; // reset + add new type
  statusBox.classList.remove("hidden");
}

function hideStatus() {
  statusBox.classList.add("hidden");
}

// Clear all current cards
function clearCards() {
  cardGrid.innerHTML = "";
}

// Create a single card element from item data
function createCard(item) {
  const card = document.createElement("article");
  card.className = "card";

  const imageWrapper = document.createElement("div");
  imageWrapper.className = "card-image-wrapper";

  const img = document.createElement("img");
  img.className = "card-image";
  img.src = item.thumbnailUrl;
  img.alt = item.title;

  imageWrapper.appendChild(img);

  const body = document.createElement("div");
  body.className = "card-body";

  const title = document.createElement("h2");
  title.className = "card-title";
  title.textContent = truncateText(item.title, 60);

  const meta = document.createElement("p");
  meta.className = "card-meta";
  meta.textContent = `Album ID: ${item.albumId} • Photo ID: ${item.id}`;

  body.appendChild(title);
  body.appendChild(meta);

  card.appendChild(imageWrapper);
  card.appendChild(body);

  return card;
}

function truncateText(text, maxLength) {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + "...";
}

// ============ MAIN FETCH FUNCTION ============
async function loadCards() {
  try {
    clearCards();
    showStatus("Loading cards from API...", "info");
    reloadBtn.disabled = true;

    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();

    // data is an array of items
    if (!Array.isArray(data)) {
      throw new Error("Unexpected API response format.");
    }

    hideStatus();

    data.forEach(item => {
      const card = createCard(item);
      cardGrid.appendChild(card);
    });
  } catch (error) {
    console.error(error);
    showStatus("Error loading data. Please try again.", "error");
  } finally {
    reloadBtn.disabled = false;
  }
}

// ============ EVENT LISTENERS ============
reloadBtn.addEventListener("click", loadCards);

// ============ INITIAL LOAD ============
loadCards();
