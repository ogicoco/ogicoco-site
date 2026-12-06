import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const config = JSON.parse(await readFile(join(root, 'line-links.json'), 'utf8'));

function htmlUrl(value) {
  const url = new URL(value);
  if (url.protocol !== 'https:') throw new Error('LINE links must use HTTPS');
  return url.href.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
}

const friendUrl = htmlUrl(config.friendUrl);
const qrImageUrl = htmlUrl(config.qrImageUrl);

function setUrl(tag, attribute, value) {
  const current = new RegExp(String.raw`\s${attribute}\s*=\s*(?:"[^"]*"|'[^']*')`, 'i');
  if (!current.test(tag)) throw new Error('Missing ' + attribute + ' in ' + tag);
  return tag.replace(current, () => ' ' + attribute + '="' + value + '"');
}

function updateLineTag(tag) {
  if (/\sdata-line-link\s*=\s*(["'])friend_add\1/i.test(tag)) {
    return setUrl(tag, 'href', friendUrl);
  }
  if (/\sdata-line-qr(?=[\s=>/])/i.test(tag)) {
    return setUrl(tag, 'src', qrImageUrl);
  }
  return tag;
}

const openingTags = /<(?:a|img)\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi;
for (const relative of await readdir(root, { recursive: true })) {
  if (!relative.endsWith('.html') || relative.split(/[\\/]/).some(part => part.startsWith('.') || part === 'node_modules')) continue;
  const path = join(root, relative);
  const original = await readFile(path, 'utf8');
  const updated = original.replace(openingTags, updateLineTag);
  if (updated !== original) await writeFile(path, updated);
}
