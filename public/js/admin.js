const tableBody = document.getElementById("feedbackTableBody");
const searchInput = document.getElementById("searchInput");
const tableMessage = document.getElementById("tableMessage");

let feedbackList = [];
let activeFilter = "all";

document.addEventListener("DOMContentLoaded", loadFeedback);

async function loadFeedback() {
  tableBody.innerHTML =
    '<tr><td colspan="7" class="table-message">Loading feedback...</td></tr>';
  try {
    const response = await fetch(`${API_BASE}/api/feedback`);
    if (!response.ok) throw new Error(`Server returned ${response.status}`);

    const data = await response.json();
    feedbackList = Array.isArray(data)
      ? data
      : Array.isArray(data.data)
        ? data.data
        : [];
    renderFeedback();
  } catch (error) {
    console.error("Load feedback error:", error);
    tableBody.innerHTML =
      '<tr><td colspan="7" class="table-message">Unable to load feedback. Check backend connection and API_BASE.</td></tr>';
    updateStats([]);
  }
}

function renderFeedback() {
  updateStats(feedbackList);

  const keyword = searchInput.value.trim().toLowerCase();
  const filtered = feedbackList.filter((item) => {
    const status = String(item.status || "open").toLowerCase();
    const matchesFilter = activeFilter === "all" || status === activeFilter;
    const searchable =
      `${item.name || ""} ${item.eventName || ""} ${item.comment || ""}`.toLowerCase();
    return matchesFilter && searchable.includes(keyword);
  });

  if (filtered.length === 0) {
    tableBody.innerHTML =
      '<tr><td colspan="7" class="table-message">No feedback found.</td></tr>';
    return;
  }

  tableBody.innerHTML = filtered
    .map((item, index) => {
      const status = String(item.status || "open").toLowerCase();
      const isResolved = status === "resolved";
      const safeName = escapeHTML(item.name || "-");
      const safeEvent = escapeHTML(item.eventName || "-");
      const safeComment = escapeHTML(item.comment || "-");
      const id = escapeHTML(String(item.id ?? ""));
      const rating = Number(item.rating) || 0;

      return `
      <tr>
        <td>${index + 1}</td>
        <td class="name-cell">${safeName}</td>
        <td>${safeEvent}</td>
        <td><span class="rating-pill">★ ${rating}/5</span></td>
        <td class="comment-cell">${safeComment}</td>
        <td><span class="status-badge ${isResolved ? "resolved" : "open"}">${isResolved ? "Resolved" : "Open"}</span></td>
        <td>
          <div class="action-buttons">
            <button class="small-button ${isResolved ? "secondary" : "resolve"}" data-action="toggle" data-id="${id}">
              ${isResolved ? "Reopen" : "Mark Resolved"}
            </button>
            <button class="small-button delete" data-action="delete" data-id="${id}">Delete</button>
          </div>
        </td>
      </tr>`;
    })
    .join("");
}

function updateStats(items) {
  const open = items.filter(
    (item) => String(item.status || "open").toLowerCase() === "open",
  ).length;
  const resolved = items.filter(
    (item) => String(item.status || "open").toLowerCase() === "resolved",
  ).length;
  document.getElementById("totalCount").textContent = items.length;
  document.getElementById("openCount").textContent = open;
  document.getElementById("resolvedCount").textContent = resolved;
}

function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char],
  );
}

searchInput.addEventListener("input", renderFeedback);

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document
      .querySelectorAll(".filter-button")
      .forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderFeedback();
  });
});

tableBody.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const id = button.dataset.id;
  const item = feedbackList.find((feedback) => String(feedback.id) === id);
  if (!item) {
    tableMessage.textContent =
      "Could not find this feedback. Refresh the page and try again.";
    return;
  }

  if (button.dataset.action === "delete") {
    if (!confirm("Are you sure you want to delete this feedback?")) return;
    await deleteFeedback(id);
  }

  if (button.dataset.action === "toggle") {
    const currentStatus = String(item.status || "open").toLowerCase();
    const nextStatus = currentStatus === "resolved" ? "open" : "resolved";
    await updateFeedbackStatus(id, nextStatus);
  }
});

async function updateFeedbackStatus(id, status) {
  try {
    const response = await fetch(
      `${API_BASE}/api/feedback/${encodeURIComponent(id)}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      },
    );
    if (!response.ok) throw new Error(`Server returned ${response.status}`);
    tableMessage.textContent = "Feedback status updated.";
    await loadFeedback();
  } catch (error) {
    console.error("Update feedback error:", error);
    tableMessage.textContent =
      "Could not update status. Check the backend API.";
  }
}

async function deleteFeedback(id) {
  try {
    const response = await fetch(
      `${API_BASE}/api/feedback/${encodeURIComponent(id)}`,
      {
        method: "DELETE",
      },
    );
    if (!response.ok) throw new Error(`Server returned ${response.status}`);
    tableMessage.textContent = "Feedback deleted.";
    await loadFeedback();
  } catch (error) {
    console.error("Delete feedback error:", error);
    tableMessage.textContent =
      "Could not delete feedback. Check the backend API.";
  }
}
