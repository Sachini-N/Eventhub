// Compatibility only for deployments still running node server.js.
module.exports = require('./src/server');
if (require.main === module && !process.env.VERCEL) module.exports.startServer();
