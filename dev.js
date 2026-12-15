// Simple development server for SIG KENDAL website
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const PUBLIC_DIR = '.';

const server = http.createServer((req, res) => {
    // Handle CORS for local development
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }
    
    // Serve static files
    let filePath = path.join(PUBLIC_DIR, req.url);
    if (filePath === path.join(PUBLIC_DIR, '/')) {
        filePath = path.join(PUBLIC_DIR, '/index.html');
    }
    
    fs.readFile(filePath, (err, data) => {
        if (err) {
            if (err.code === 'ENOENT') {
                // File not found, serve 404
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end(`<html><body><h1>404 - Page Not Found</h1><p>The requested URL ${req.url} was not found on this server.</p></body></html>`);
            } else {
                // Server error
                res.writeHead(500, { 'Content-Type': 'text/html' });
                res.end(`<html><body><h1>500 - Server Error</h1><p>An error occurred while serving the requested file.</p></body></html>`);
            }
            return;
        }
        
        // Determine content type
        const ext = path.extname(filePath);
        let contentType = 'text/html';
        
        switch (ext) {
            case '.html':
                contentType = 'text/html';
                break;
            case '.css':
                contentType = 'text/css';
                break;
            case '.js':
                contentType = 'application/javascript';
                break;
            case '.json':
                contentType = 'application/json';
                break;
            case '.png':
                contentType = 'image/png';
                break;
            case '.jpg':
            case '.jpeg':
                contentType = 'image/jpeg';
                break;
            case '.gif':
                contentType = 'image/gif';
                break;
            case '.svg':
                contentType = 'image/svg+xml';
                break;
            case '.ico':
                contentType = 'image/x-icon';
                break;
        }
        
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
    });
});

server.listen(PORT, () => {
    console.log(`🚀 SIG KENDAL Development Server Running!`);
    console.log(`📱 Local: http://localhost:${PORT}`);
    console.log(`🌐 Open your browser and navigate to the URL above`);
    console.log(`📁 Serving files from: ${PUBLIC_DIR}`);
    console.log(`📄 Press Ctrl+C to stop the server`);
    console.log('');
    console.log('✨ Features:');
    console.log('   • Static file serving');
    console.log('   • CORS enabled for local development');
    console.log('   • Responsive design preview');
    console.log('   • Live reload capabilities (requires additional setup)');
});

// Handle server errors
server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`❌ Port ${PORT} is already in use.`);
        console.log('💡 Try running: npm install -g http-server');
        console.log('💡 Or use: python3 -m http.server 3000');
    } else {
        console.error('❌ Server error:', err);
    }
    process.exit(1);
});