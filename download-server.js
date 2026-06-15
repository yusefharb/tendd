const http = require('http');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// First, create the archive
const dir = '/home/team/shared';
const archivePath = '/tmp/tendd-files.tar.gz';

try {
  execSync(`tar czf ${archivePath} --exclude='*/node_modules/*' --exclude='*/dist/*' --exclude='*/package-lock.json' --exclude='*/make-archive.sh' --exclude='*/serve.sh' --exclude='*/start-tendd.sh' -C ${dir} .`);
  console.log('Archive created');
} catch(e) {
  console.log('Archive error:', e.message);
}

const server = http.createServer((req, res) => {
  if (req.url === '/download') {
    const stat = fs.statSync(archivePath);
    res.writeHead(200, {
      'Content-Type': 'application/octet-stream',
      'Content-Length': stat.size,
      'Content-Disposition': 'attachment; filename="tendd-files.tar.gz"'
    });
    const stream = fs.createReadStream(archivePath);
    stream.pipe(res);
  } else {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      <h1>Tendd Download Server</h1>
      <p><a href="/download" download>Click here to download tendd-files.tar.gz</a></p>
      <p>This server runs on port 9999</p>
    `);
  }
});

server.listen(9999, '0.0.0.0', () => {
  console.log('Download server running on http://0.0.0.0:9999');
  console.log('Visit http://localhost:9999 to download');
});