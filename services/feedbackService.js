const fs = require("fs").promises;
const path = require("path");
const { randomUUID } = require("crypto");

const DATA_PATH = path.join(__dirname, "../data/feedback.json");

async function getAllFeedback() {
  const data = await fs.readFile(DATA_PATH, "utf-8");
  return JSON.parse(data);
}

async function saveFeedback(feedback) {
  await fs.writeFile(DATA_PATH, JSON.stringify(feedback, null, 2));
}

async function createFeedback(feedbackData) {
  const feedback = await getAllFeedback();

  const newFeedback = {
    id: randomUUID(),
    name: feedbackData.name,
    eventName: feedbackData.eventName,
    rating: feedbackData.rating,
    comment: feedbackData.comment || "",
    status: "open",
  };

  feedback.push(newFeedback);
  await saveFeedback(feedback);

  return newFeedback;
}

async function updateFeedback(id, updateData) {
  const feedback = await getAllFeedback();

  const index = feedback.findIndex((item) => item.id === id);

  if (index === -1) {
    return null;
  }

  feedback[index] = {
    ...feedback[index],
    ...updateData,
  };

  await saveFeedback(feedback);

  return feedback[index];
}

async function deleteFeedback(id) {
  const feedback = await getAllFeedback();

  const index = feedback.findIndex((item) => item.id === id);

  if (index === -1) {
    return null;
  }

  const deletedFeedback = feedback.splice(index, 1)[0];

  await saveFeedback(feedback);

  return deletedFeedback;
}

module.exports = {
  getAllFeedback,
  createFeedback,
  updateFeedback,
  deleteFeedback,
};
