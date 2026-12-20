'use strict';

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const homepageDir = path.join(rootDir, 'homepage');

const files = [
    [path.join(homepageDir, 'index.html'), path.join(publicDir, 'index.html')],
    [path.join(homepageDir, 'img.json'), path.join(publicDir, 'img.json')],
    [path.join(homepageDir, 'tencent12920023829422040825.txt'), path.join(publicDir, 'tencent12920023829422040825.txt')],
    [path.join(rootDir, 'source', 'CNAME'), path.join(publicDir, 'CNAME')]
];

fs.mkdirSync(publicDir, { recursive: true });

for (const [source, target] of files) {
    fs.copyFileSync(source, target);
}

fs.cpSync(path.join(homepageDir, 'rclone-gdrive'), path.join(publicDir, 'rclone-gdrive'), { recursive: true });

// Standalone pages share theme assets but belong to the site root.
if (typeof hexo === 'undefined') {
    for (const page of ['guestbook', 'projects']) {
        fs.renameSync(path.join(publicDir, 'blog', page), path.join(publicDir, page));
    }
}
