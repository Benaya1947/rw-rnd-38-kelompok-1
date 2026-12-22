const feedbackService = require("../services/feedbackService");

async function getFeedback(req, res) {
  try {
    const feedback = await feedbackService.getAllFeedback();
    res.status(200).json(feedback);
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve feedback.",
    });
  }
}

async function createFeedback(req, res) {
  try {
    const { name, eventName, rating, comment } = req.body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof eventName !== "string" ||
      !eventName.trim() ||
      !Number.isInteger(rating) ||
      rating < 1 ||
      rating > 5 ||
      (comment !== undefined && typeof comment !== "string")
    ) {
      return res.status(400).json({
        message: "Invalid feedback data.",
      });
    }

    const newFeedback = await feedbackService.createFeedback({
      name: name.trim(),
      eventName: eventName.trim(),
      rating,
      comment: comment?.trim() || "",
    });

    res.status(201).json({
      message: "Feedback created successfully.",
      data: newFeedback,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create feedback.",
    });
  }
}

async function updateFeedback(req, res) {
  try {
    const { status } = req.body;

    if (!["open", "resolved"].includes(status)) {
      return res.status(400).json({
        message: "Status must be open or resolved.",
      });
    }

    const updatedFeedback = await feedbackService.updateFeedback(
      req.params.id,
      { status },
    );

    if (!updatedFeedback) {
      return res.status(404).json({
        message: "Feedback not found.",
      });
    }

    res.status(200).json({
      message: "Feedback updated successfully.",
      data: updatedFeedback,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update feedback.",
    });
  }
}

async function deleteFeedback(req, res) {
  try {
    const deletedFeedback = await feedbackService.deleteFeedback(req.params.id);

    if (!deletedFeedback) {
      return res.status(404).json({
        message: "Feedback not found.",
      });
    }

    res.status(200).json({
      message: "Feedback deleted successfully.",
      data: deletedFeedback,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete feedback.",
    });
  }
}

module.exports = {
  getFeedback,
  createFeedback,
  updateFeedback,
  deleteFeedback,
};
