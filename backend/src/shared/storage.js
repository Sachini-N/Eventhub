const path = require('node:path');

const backend = path.resolve(__dirname, '../..');
const root = process.env.VERCEL
  ? '/tmp/trace-media'
  : path.join(backend, 'storage', 'uploads');

// Existing files stay readable while all new local writes share one storage root.
module.exports = {
  eventUploads: path.join(root, 'events'),
  academyUploads: path.join(root, 'academy'),
  legacyEvents: path.join(backend, 'public', 'uploads'),
  legacyAcademy: process.env.VERCEL ? '/tmp/uploads' : path.join(backend, 'uploads'),
};
