const pool = require("./config/db");

async function testConnection() {
  try {
    const result = await pool.query(
      "SELECT COUNT(*)::int AS total FROM feedbacks",
    );

    console.log("Database connected successfully!");
    console.log(`Total feedback: ${result.rows[0].total}`);
  } catch (error) {
    console.error("Database connection failed:");
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

testConnection();
