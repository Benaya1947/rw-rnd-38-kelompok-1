const feedbackForm = document.getElementById("feedbackForm");
const formMessage = document.getElementById("formMessage");
const submitButton = document.getElementById("submitButton");

feedbackForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const selectedRating = document.querySelector('input[name="rating"]:checked');
  if (!selectedRating) {
    showMessage("Please choose a rating first.", "error");
    return;
  }

  const feedback = {
    name: document.getElementById("name").value.trim(),
    eventName: document.getElementById("eventName").value.trim(),
    rating: Number(selectedRating.value),
    comment: document.getElementById("comment").value.trim(),
  };

  if (!feedback.name || !feedback.eventName) {
    showMessage("Please complete your name and event name.", "error");
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Submitting...";

  try {
    const response = await fetch(`${API_BASE}/api/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(feedback),
    });

    if (!response.ok) {
      throw new Error(`Server returned ${response.status}`);
    }

    showMessage("Thank you! Your feedback has been submitted.", "success");
    feedbackForm.reset();
  } catch (error) {
    console.error("Submit feedback error:", error);
    showMessage(
      "Could not submit feedback. Check that the backend is running and API_BASE is correct.",
      "error",
    );
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Submit Feedback";
  }
});

function showMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;
}
