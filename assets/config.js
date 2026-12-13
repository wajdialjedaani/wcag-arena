/*
 * Leaderboard backend settings.
 * Leave both values empty to run in demo mode (scores are kept in this browser only).
 * After setting up Supabase (see README.md), paste your Project URL and your
 * anon / publishable key here. The anon key is safe to publish: the database only
 * allows the three functions defined in supabase/schema.sql.
 */
window.A11Y_CONFIG = {
  supabaseUrl: "",
  supabaseKey: "",
  questionsPerRound: 10,
  pointsPerCorrect: 10
};
