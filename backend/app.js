// Legacy hosts running node app.js. New deployments use npm start.
module.exports = require('./src/app');
if (require.main === module && !process.env.VERCEL) require('./src/server').startServer();
