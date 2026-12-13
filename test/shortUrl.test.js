'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const ShortUrl = require('../models/shortUrl');

test('accepts http and https URLs', () => {
  for (const fullUrl of ['http://example.com', 'https://example.com/path?q=1#x']) {
    assert.equal(new ShortUrl({ fullUrl }).validateSync(), undefined, fullUrl);
  }
});

test('rejects missing and non-http(s) URLs', () => {
  for (const fullUrl of [undefined, '', 'example.com', 'ftp://example.com', 'javascript:alert(1)']) {
    const error = new ShortUrl({ fullUrl }).validateSync();
    assert.ok(error && error.errors.fullUrl, String(fullUrl));
  }
});

test('generates a unique short id and starts at zero clicks', () => {
  const a = new ShortUrl({ fullUrl: 'https://example.com/a' });
  const b = new ShortUrl({ fullUrl: 'https://example.com/b' });
  assert.ok(a.shortUrl && a.shortUrl.length >= 6);
  assert.notEqual(a.shortUrl, b.shortUrl);
  assert.equal(a.clicks, 0);
});
