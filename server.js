// SIG KENDAL Development Server
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;

const server = http.createServer((req, res) => {
    // Handle CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }
    
    // Normalize URL
    let fileUrl = req.url;
    if (fileUrl === '/') {
        fileUrl = '/index.html';
    }
    
    // Construct file path
    let filePath = path.join(process.cwd(), fileUrl.substring(1));
    
    // Read and serve the file
    fs.readFile(filePath, (err, data) => {
        if (err) {
            if (err.code === 'ENOENT') {
                // File not found
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<html><body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;"><h1>404 - Page Not Found</h1><p>The requested URL ' + req.url + ' was not found on this server.</p></body></html>');
            } else {
                // Server error
                res.writeHead(500, { 'Content-Type': 'text/html' });
                res.end('<html><body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;"><h1>500 - Server Error</h1><p>An error occurred while serving the requested file.</p></body></html>');
            }
            return;
        }
        
        // Determine content type based on file extension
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

// Start the server
server.listen(PORT, () => {
    console.log('\n');
    console.log('🚀 =============================================');
    console.log('🚀 SIG KENDAL Development Server Running!');
    console.log('🚀 =============================================');
    console.log('');
    console.log('📱 Local Access: http://localhost:' + PORT);
    console.log('');
    console.log('🌐 Website Features:');
    console.log('   • Main landing page with carousel');
    console.log('   • 7 comprehensive pages (index, maps, kepadatan, luas-wilayah, penduduk, industri, tentang)');
    console.log('   • Interactive map previews via iframe');
    console.log('   • Responsive design for all devices');
    console.log('   • Modern UI/UX with animations');
    console.log('');
    console.log('📁 Project Structure:');
    console.log('   • index.html - Home page with overview');
    console.log('   • maps.html - All thematic maps overview');
    console.log('   • kepadatan.html - Population density map');
    console.log('   • luas-wilayah.html - Administrative boundary map');
    console.log('   • penduduk.html - Population distribution map');
    console.log('   • industri.html - Industrial manufacturing map');
    console.log('   • tentang.html - Information about SIG KENDAL');
    console.log('');
    console.log('✨ Technology Stack:');
    console.log('   • HTML5 with semantic markup');
    console.log('   • CSS3 with custom animations and gradients');
    console.log('   • Bootstrap 5 grid system');
    console.log('   • jQuery and Owl Carousel');
    console.log('   • WOW.js for scroll animations');
    console.log('');
    console.log('🎯 SIG Maps Integration:');
    console.log('   • 5 thematic maps from D:\SIG KENDAL\\maps web');
    console.log('   • Population density, boundaries, demographics, industry, scoring');
    console.log('');
    console.log('Press Ctrl+C to stop the server');
    console.log('🚀 =============================================');
});

// Handle server errors
server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error('\n❌ Port ' + PORT + ' is already in use.');
        console.log('💡 Try stopping any existing server or use a different port.');
    } else {
        console.error('\n❌ Server error:', err);
    }
    process.exit(1);
});