/**
 * Local development only (npm start): serves the admin API from /api so the admin panel works
 * without Vercel. Without GITHUB_TOKEN in .env.local, saves are written to disk.
 */
const path = require("path");
const { createHandlers } = require("../api/_lib/core");

module.exports = function setupProxy(app) {
  const handlers = createHandlers({ localRoot: path.resolve(__dirname, "..") });
  const wrap = (fn) => (req, res) =>
    fn(req, res).catch((err) => {
      res.statusCode = 500;
      res.end(JSON.stringify({ error: err.message }));
    });
  app.all("/api/gate", wrap(handlers.gate));
  app.all("/api/login", wrap(handlers.login));
  app.all("/api/logout", wrap(handlers.logout));
  app.all("/api/session", wrap(handlers.session));
  app.all("/api/data", wrap(handlers.data));
  app.all("/api/save", wrap(handlers.save));
  app.all("/api/status", wrap(handlers.status));
  app.all("/api/admin-path", wrap(handlers.adminPath));
  app.all("/api/change-password", wrap(handlers.changePassword));
};
