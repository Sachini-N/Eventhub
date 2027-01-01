const test = require('node:test');
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const { Readable, Writable } = require('node:stream');

test('configured image uploads use Cloudinary and return the HTTPS URL', async t => {
  process.env.CLOUDINARY_CLOUD_NAME = ' demo ';
  process.env.CLOUDINARY_API_KEY = randomUUID();
  process.env.CLOUDINARY_API_SECRET = randomUUID();
  const storage = require('./cloudinary');
  assert.equal(storage.isCloudinaryConfigured, true);
  assert.equal(storage.cloudinary.config().cloud_name, 'demo');
  assert.equal(storage.cloudinary.config().secure, true);
  const url = 'https://res.cloudinary.com/demo/image/upload/test.png';
  t.mock.method(storage.cloudinary.uploader, 'upload_stream', (options, done) => {
    assert.equal(options.resource_type, 'image');
    assert.ok(options.allowed_formats.includes('png'));
    return new Writable({
      write(chunk, encoding, next) { next(); },
      final(next) { done(null, { secure_url: url }); next(); },
    });
  });
  const file = { mimetype: 'image/png', stream: Readable.from(Buffer.from('fixture')) };
  const result = await new Promise((resolve, reject) => {
    storage.upload.storage._handleFile({}, file, (err, data) => err ? reject(err) : resolve(data));
  });
  assert.equal(result.secure_url, url);
});
