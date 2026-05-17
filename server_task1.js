var http = require('http');

var server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<html><body><h2><b>Home Page.</b></h2></body></html>');
    } else if (req.url === '/about') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<html><body><h2><b>About Page.</b></h2></body></html>');
    } else if (req.url === '/contact') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<html><body><h2><b>Contact Page.</b></h2></body></html>');
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Invalid Request!');
    }
});

server.listen(5000, () => {
    console.log('The NodeJS server on port 5000 is now running....');
});
