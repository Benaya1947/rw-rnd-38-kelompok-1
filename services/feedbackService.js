const pool = require("../config/db");
const { randomUUID } = require("crypto");

async function dbQuery(sql, params = []) {
  await pool.ready;
  return pool.query(sql, params);
}

const FEEDBACK_FIELDS = `
    id,
    name,
    event_name AS "eventName",
    rating,
    comment,
    status
`;

async function getAllFeedback() {
  const result = await dbQuery(`
        SELECT ${FEEDBACK_FIELDS}
        FROM feedbacks
        ORDER BY created_at DESC, id ASC
    `);

  return result.rows;
}

async function createFeedback(feedbackData) {
  const id = randomUUID();

  const result = await dbQuery(
    `
        INSERT INTO feedbacks
            (id, name, event_name, rating, comment, status)
        VALUES
            ($1, $2, $3, $4, $5, $6)
        RETURNING ${FEEDBACK_FIELDS}
        `,
    [
      id,
      feedbackData.name,
      feedbackData.eventName,
      feedbackData.rating,
      feedbackData.comment || "",
      "open",
    ],
  );

  return result.rows[0];
}

async function updateFeedback(id, updateData) {
  const result = await dbQuery(
    `
        UPDATE feedbacks
        SET status = $1
        WHERE id = $2
        RETURNING ${FEEDBACK_FIELDS}
        `,
    [updateData.status, id],
  );

  return result.rows[0] || null;
}

async function deleteFeedback(id) {
  const result = await dbQuery(
    `
        DELETE FROM feedbacks
        WHERE id = $1
        RETURNING ${FEEDBACK_FIELDS}
        `,
    [id],
  );

  return result.rows[0] || null;
}

module.exports = {
  getAllFeedback,
  createFeedback,
  updateFeedback,
  deleteFeedback,
};
